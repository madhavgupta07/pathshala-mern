import asyncHandler from 'express-async-handler';
import Subject from '../models/Subject.js';
import Topic from '../models/Topic.js';
import Lesson from '../models/Lesson.js';
import Quiz from '../models/Quiz.js';

const escapeRegex = value => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const getSubjects = asyncHandler(async (req, res) => {
  const filter = { published: true };
  if (req.query.stage && ['Prelims', 'Mains', 'Prelims & Mains'].includes(req.query.stage)) {
    filter.stage = { $in: [req.query.stage, 'Prelims & Mains'] };
  }
  const subjects = await Subject.find(filter).sort({ order: 1 }).lean();
  const ids = subjects.map(s => s._id);
  const [topics, lessons] = await Promise.all([
    Topic.aggregate([{ $match: { subject: { $in: ids }, published: true } }, { $group: { _id: '$subject', topics: { $sum: 1 } } }]),
    Lesson.aggregate([{ $match: { subject: { $in: ids }, published: true } }, { $group: { _id: '$subject', lessons: { $sum: 1 } } }])
  ]);
  const topicMap = new Map(topics.map(c => [String(c._id), c.topics]));
  const lessonMap = new Map(lessons.map(c => [String(c._id), c.lessons]));
  res.json(subjects.map(s => ({
    ...s,
    topicCount: topicMap.get(String(s._id)) || 0,
    lessonCount: lessonMap.get(String(s._id)) || 0
  })));
});

export const getTopics = asyncHandler(async (req, res) => {
  const subject = await Subject.findOne({ slug: req.params.slug, published: true });
  if (!subject) { res.status(404); throw new Error('Subject not found.'); }
  const topics = await Topic.find({ subject: subject._id, published: true }).sort({ order: 1 }).lean();
  const lessons = await Lesson.aggregate([{ $match: { subject: subject._id, published: true } }, { $group: { _id: '$topic', count: { $sum: 1 } } }]);
  const map = new Map(lessons.map(x => [String(x._id), x.count]));
  res.json({ subject, topics: topics.map(t => ({ ...t, lessonCount: map.get(String(t._id)) || 0 })) });
});

export const getLessons = asyncHandler(async (req, res) => {
  const filter = { published: true };
  if (req.query.topic) filter.topic = req.query.topic;
  if (req.query.subject) {
    const subject = await Subject.findOne({ slug: req.query.subject, published: true }).select('_id');
    if (!subject) return res.json({ lessons: [], total: 0, page: 1, pages: 0 });
    filter.subject = subject._id;
  }
  if (req.query.stage && ['Prelims', 'Mains'].includes(req.query.stage)) {
    filter.stage = { $in: [req.query.stage, 'Prelims & Mains'] };
  }
  if (req.query.q?.trim()) {
    const regex = new RegExp(escapeRegex(req.query.q.trim()), 'i');
    filter.$or = [{ title: regex }, { subtitle: regex }, { tags: regex }, { 'sections.body': regex }];
  }
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));
  const [lessons, total] = await Promise.all([
    Lesson.find(filter)
      .select('title slug subtitle stage tags readingMinutes order subject topic keyFact published')
      .populate('subject', 'name slug code')
      .populate('topic', 'title slug')
      .sort({ order: 1, title: 1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Lesson.countDocuments(filter)
  ]);
  res.json({ lessons, total, page, pages: Math.ceil(total / limit) });
});

export const getLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findOne({ _id: req.params.id, published: true }).populate('subject', 'name slug code').populate('topic', 'title slug');
  if (!lesson) { res.status(404); throw new Error('Lesson not found.'); }
  res.json(lesson);
});

export const getLibraryOverview = asyncHandler(async (_req, res) => {
  const [subjects, topicCount, lessonCount, quizCount, totalQuestions] = await Promise.all([
    Subject.find({ published: true }).sort({ order: 1 }).lean(),
    Topic.countDocuments({ published: true }),
    Lesson.countDocuments({ published: true }),
    Quiz.countDocuments({ published: true }),
    Quiz.aggregate([{ $match: { published: true } }, { $group: { _id: null, questions: { $sum: { $size: '$questions' } } } }])
  ]);

  const [topicAgg, lessonAgg, recentLessons, quizzes] = await Promise.all([
    Topic.aggregate([{ $match: { published: true } }, { $group: { _id: '$subject', count: { $sum: 1 } } }]),
    Lesson.aggregate([{ $match: { published: true } }, { $group: { _id: '$subject', count: { $sum: 1 } } }]),
    Lesson.find({ published: true }).select('title subtitle stage readingMinutes subject topic').populate('subject', 'name slug code').populate('topic', 'title slug').sort({ createdAt: -1 }).limit(6),
    Quiz.find({ published: true }).select('title description stage difficulty subject').populate('subject', 'name slug').sort({ createdAt: 1 }).limit(8)
  ]);
  const topicMap = new Map(topicAgg.map(x => [String(x._id), x.count]));
  const lessonMap = new Map(lessonAgg.map(x => [String(x._id), x.count]));

  res.json({
    stats: {
      subjects: subjects.length,
      topics: topicCount,
      lessons: lessonCount,
      quizzes: quizCount,
      questions: totalQuestions[0]?.questions || 0
    },
    subjects: subjects.map(s => ({
      ...s,
      topicCount: topicMap.get(String(s._id)) || 0,
      lessonCount: lessonMap.get(String(s._id)) || 0
    })),
    recentLessons,
    quizzes: quizzes.map(q => ({ ...q, questionCount: q.questions?.length || 0 }))
  });
});

export const searchLibrary = asyncHandler(async (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q) return res.json({ lessons: [], quizzes: [] });
  const regex = new RegExp(escapeRegex(q), 'i');
  const [lessons, quizzes] = await Promise.all([
    Lesson.find({ published: true, $or: [{ title: regex }, { subtitle: regex }, { tags: regex }, { 'sections.body': regex }] })
      .select('title subtitle stage readingMinutes subject topic')
      .populate('subject', 'name slug')
      .populate('topic', 'title slug')
      .limit(20),
    Quiz.find({ published: true, $or: [{ title: regex }, { description: regex }, { 'questions.prompt': regex }] })
      .select('title description stage difficulty subject questions')
      .populate('subject', 'name slug')
      .limit(10)
  ]);
  res.json({
    lessons,
    quizzes: quizzes.map(quiz => ({ ...quiz, questionCount: quiz.questions.length, questions: undefined }))
  });
});
