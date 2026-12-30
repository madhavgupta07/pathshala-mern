import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import Subject from '../models/Subject.js';
import Topic from '../models/Topic.js';
import Lesson from '../models/Lesson.js';
import Quiz from '../models/Quiz.js';
import User from '../models/User.js';
import Progress from '../models/Progress.js';

const STAGES = ['Prelims', 'Mains', 'Prelims & Mains'];
const slugify = value => String(value || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const badRequest = (res, message) => { res.status(400); throw new Error(message); };
const notFound = (res, message = 'Content not found.') => { res.status(404); throw new Error(message); };
const isValidId = id => mongoose.Types.ObjectId.isValid(id);

const cleanQuestions = questions => {
  if (!Array.isArray(questions) || !questions.length) return null;
  return questions.map((q, index) => {
    if (!q.prompt?.trim() || !Array.isArray(q.options) || q.options.length < 2) return null;
    const correctIndex = Number(q.correctIndex);
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= q.options.length) return null;
    return {
      ...(isValidId(q._id) ? { _id: q._id } : {}),
      topicLabel: String(q.topicLabel || '').trim(),
      prompt: q.prompt.trim(),
      options: q.options.map(o => String(o || '').trim()),
      correctIndex,
      explanation: String(q.explanation || '').trim()
    };
  });
};

const cleanSections = sections => (Array.isArray(sections) ? sections : [])
  .filter(s => s?.heading?.trim() || s?.body?.trim())
  .map(s => ({ heading: String(s.heading || '').trim(), body: String(s.body || '').trim() }));

const allowed = (body, keys) => Object.fromEntries(keys.filter(k => body[k] !== undefined).map(k => [k, body[k]]));

export const getOverview = asyncHandler(async (_req, res) => {
  const [subjects, topics, lessons, quizzes, users] = await Promise.all([
    Subject.find().sort({ order: 1 }).lean(),
    Topic.find().lean(),
    Lesson.find().select('subject topic title published stage').lean(),
    Quiz.find().select('subject title published stage questions').lean(),
    User.find().select('name email role createdAt').sort({ createdAt: -1 }).lean()
  ]);

  const [topicAgg, lessonAgg, quizAgg] = await Promise.all([
    Topic.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 } } }]),
    Lesson.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 } } }]),
    Quiz.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 } } }])
  ]);
  const tMap = new Map(topicAgg.map(x => [String(x._id), x.count]));
  const lMap = new Map(lessonAgg.map(x => [String(x._id), x.count]));
  const qMap = new Map(quizAgg.map(x => [String(x._id), x.count]));

  res.json({
    stats: {
      subjects: subjects.length,
      topics: topics.length,
      lessons: lessons.length,
      quizzes: quizzes.length,
      questions: quizzes.reduce((sum, q) => sum + (q.questions?.length || 0), 0),
      users: users.length,
      admins: users.filter(u => u.role === 'admin').length,
      publishedLessons: lessons.filter(l => l.published).length,
      draftLessons: lessons.filter(l => !l.published).length,
      publishedQuizzes: quizzes.filter(q => q.published).length,
      draftQuizzes: quizzes.filter(q => !q.published).length
    },
    subjectBreakdown: subjects.map(s => ({
      _id: s._id, name: s.name, slug: s.slug, code: s.code, stage: s.stage, published: s.published,
      topics: tMap.get(String(s._id)) || 0,
      lessons: lMap.get(String(s._id)) || 0,
      quizzes: qMap.get(String(s._id)) || 0
    })),
    recentLessons: lessons.slice(-8).reverse(),
    recentUsers: users.slice(0, 8)
  });
});

// ---------- Subjects ----------
export const adminListSubjects = asyncHandler(async (_req, res) => {
  const [subjects, topicAgg, lessonAgg, quizAgg] = await Promise.all([
    Subject.find().sort({ order: 1 }).lean(),
    Topic.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 } } }]),
    Lesson.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 } } }]),
    Quiz.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 } } }])
  ]);
  const tMap = new Map(topicAgg.map(x => [String(x._id), x.count]));
  const lMap = new Map(lessonAgg.map(x => [String(x._id), x.count]));
  const qMap = new Map(quizAgg.map(x => [String(x._id), x.count]));
  res.json(subjects.map(s => ({
    ...s,
    topicCount: tMap.get(String(s._id)) || 0,
    lessonCount: lMap.get(String(s._id)) || 0,
    quizCount: qMap.get(String(s._id)) || 0
  })));
});

export const adminCreateSubject = asyncHandler(async (req, res) => {
  const { name, slug, code, description, stage, published, order } = req.body;
  if (!name?.trim()) badRequest(res, 'Subject name is required.');
  const finalSlug = slugify(slug || name);
  if (!finalSlug) badRequest(res, 'A valid slug is required.');
  if (await Subject.findOne({ slug: finalSlug })) badRequest(res, 'A subject with this slug already exists.');
  const subject = await Subject.create({
    name: name.trim(), slug: finalSlug, code: String(code || '').trim(), description: String(description || '').trim(),
    stage: STAGES.includes(stage) ? stage : 'Prelims & Mains',
    published: published !== false, order: Number(order) || 0
  });
  res.status(201).json(subject);
});

export const adminUpdateSubject = asyncHandler(async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  if (!subject) notFound(res, 'Subject not found.');
  const patch = allowed(req.body, ['name', 'code', 'description', 'stage', 'published', 'order']);
  if (req.body.slug !== undefined) {
    const finalSlug = slugify(req.body.slug);
    if (!finalSlug) badRequest(res, 'A valid slug is required.');
    if (await Subject.findOne({ slug: finalSlug, _id: { $ne: subject._id } })) badRequest(res, 'Slug is already in use.');
    patch.slug = finalSlug;
  }
  if (patch.stage && !STAGES.includes(patch.stage)) delete patch.stage;
  Object.assign(subject, patch);
  await subject.save();
  res.json(subject);
});

export const adminDeleteSubject = asyncHandler(async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  if (!subject) notFound(res, 'Subject not found.');
  const topics = await Topic.find({ subject: subject._id }).select('_id');
  const topicIds = topics.map(t => t._id);
  const [lessons, quizzes] = await Promise.all([
    Lesson.find({ subject: subject._id }).select('_id'),
    Quiz.find({ subject: subject._id }).select('_id')
  ]);
  await Promise.all([
    Lesson.deleteMany({ subject: subject._id }),
    Quiz.deleteMany({ subject: subject._id }),
    Topic.deleteMany({ subject: subject._id }),
    Progress.updateMany({}, { $pull: { completedLessons: { $in: lessons.map(l => l._id) }, quizAttempts: { quiz: { $in: quizzes.map(q => q._id) } } } }),
    subject.deleteOne()
  ]);
  res.json({ message: 'Subject and its topics, lessons and quizzes were deleted.', topicIds });
});

// ---------- Topics ----------
export const adminListTopics = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.subject && isValidId(req.query.subject)) filter.subject = req.query.subject;
  if (req.query.q?.trim()) filter.title = new RegExp(String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  const [topics, lessonAgg] = await Promise.all([
    Topic.find(filter).populate('subject', 'name slug').sort({ order: 1, title: 1 }).lean(),
    Lesson.aggregate([{ $group: { _id: '$topic', count: { $sum: 1 } } }])
  ]);
  const lMap = new Map(lessonAgg.map(x => [String(x._id), x.count]));
  res.json(topics.map(t => ({ ...t, lessonCount: lMap.get(String(t._id)) || 0 })));
});

export const adminCreateTopic = asyncHandler(async (req, res) => {
  const { subject, title, slug, description, stage, published, order } = req.body;
  if (!isValidId(subject)) badRequest(res, 'Select a valid subject.');
  if (!title?.trim()) badRequest(res, 'Topic title is required.');
  if (!(await Subject.findById(subject))) badRequest(res, 'Subject does not exist.');
  const finalSlug = slugify(slug || title);
  if (await Topic.findOne({ subject, slug: finalSlug })) badRequest(res, 'A topic with this slug already exists in the subject.');
  const topic = await Topic.create({
    subject, title: title.trim(), slug: finalSlug, description: String(description || '').trim(),
    stage: STAGES.includes(stage) ? stage : 'Prelims & Mains',
    published: published !== false, order: Number(order) || 0
  });
  res.status(201).json(topic);
});

export const adminUpdateTopic = asyncHandler(async (req, res) => {
  const topic = await Topic.findById(req.params.id);
  if (!topic) notFound(res, 'Topic not found.');
  const patch = allowed(req.body, ['title', 'description', 'stage', 'published', 'order', 'subject']);
  if (patch.title) patch.title = String(patch.title).trim();
  if (req.body.slug !== undefined) patch.slug = slugify(req.body.slug);
  if (patch.stage && !STAGES.includes(patch.stage)) delete patch.stage;
  if (patch.subject && !(await Subject.findById(patch.subject))) badRequest(res, 'Subject does not exist.');
  Object.assign(topic, patch);
  await topic.save();
  res.json(topic);
});

export const adminDeleteTopic = asyncHandler(async (req, res) => {
  const topic = await Topic.findById(req.params.id);
  if (!topic) notFound(res, 'Topic not found.');
  const lessons = await Lesson.find({ topic: topic._id }).select('_id');
  await Promise.all([
    Lesson.deleteMany({ topic: topic._id }),
    Progress.updateMany({}, { $pull: { completedLessons: { $in: lessons.map(l => l._id) } } }),
    topic.deleteOne()
  ]);
  res.json({ message: 'Topic and its lessons were deleted.' });
});

// ---------- Lessons ----------
export const adminListLessons = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.subject && isValidId(req.query.subject)) filter.subject = req.query.subject;
  if (req.query.topic && isValidId(req.query.topic)) filter.topic = req.query.topic;
  if (req.query.published === 'true' || req.query.published === 'false') filter.published = req.query.published === 'true';
  if (req.query.q?.trim()) {
    const regex = new RegExp(String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ title: regex }, { subtitle: regex }, { 'sections.body': regex }];
  }
  const lessons = await Lesson.find(filter).select('title slug subtitle stage readingMinutes order subject topic published sections checkQuestion keyFact')
    .populate('subject', 'name slug').populate('topic', 'title slug').sort({ updatedAt: -1 }).limit(300).lean();
  res.json(lessons);
});

const prepareLessonPayload = async (body, res, existing) => {
  const patch = allowed(body, ['subject', 'topic', 'title', 'slug', 'subtitle', 'stage', 'tags', 'readingMinutes', 'order', 'sections', 'keyFact', 'checkQuestion', 'published']);
  if (patch.subject && !(await Subject.findById(patch.subject))) badRequest(res, 'Subject does not exist.');
  if (patch.stage && !STAGES.includes(patch.stage)) delete patch.stage;
  if (patch.sections) patch.sections = cleanSections(patch.sections);
  if (patch.tags !== undefined) patch.tags = Array.isArray(patch.tags) ? patch.tags.map(t => String(t).trim()).filter(Boolean) : [];
  if (patch.readingMinutes !== undefined) patch.readingMinutes = Math.max(1, Number(patch.readingMinutes) || 4);
  if (patch.slug !== undefined) patch.slug = slugify(patch.slug);
  else if (!existing && patch.title) patch.slug = slugify(patch.title);
  return patch;
};

export const adminCreateLesson = asyncHandler(async (req, res) => {
  const { subject, topic, title } = req.body;
  if (!isValidId(subject) || !isValidId(topic)) badRequest(res, 'Select a valid subject and topic.');
  if (!title?.trim()) badRequest(res, 'Lesson title is required.');
  if (!(await Subject.findById(subject)) || !(await Topic.findById(topic))) badRequest(res, 'Subject or topic does not exist.');
  const patch = await prepareLessonPayload(req.body, res);
  const lesson = await Lesson.create({ ...patch, title: title.trim(), slug: patch.slug || slugify(title) });
  res.status(201).json(lesson);
});

export const adminUpdateLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) notFound(res, 'Lesson not found.');
  const patch = await prepareLessonPayload(req.body, res, lesson);
  if (patch.title) patch.title = String(patch.title).trim();
  Object.assign(lesson, patch);
  await lesson.save();
  res.json(lesson);
});

export const adminDeleteLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) notFound(res, 'Lesson not found.');
  await Promise.all([
    lesson.deleteOne(),
    Progress.updateMany({}, { $pull: { completedLessons: lesson._id } })
  ]);
  res.json({ message: 'Lesson deleted.' });
});

// ---------- Quizzes ----------
export const adminListQuizzes = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.subject && isValidId(req.query.subject)) filter.subject = req.query.subject;
  const quizzes = await Quiz.find(filter).populate('subject', 'name slug').sort({ updatedAt: -1 }).lean();
  res.json(quizzes.map(q => ({ ...q, questionCount: q.questions.length })));
});

export const adminCreateQuiz = asyncHandler(async (req, res) => {
  const { title, description, subject, stage, difficulty, published } = req.body;
  if (!title?.trim()) badRequest(res, 'Quiz title is required.');
  const questions = cleanQuestions(req.body.questions);
  if (!questions) badRequest(res, 'Add at least one valid question with options, a correct answer and an explanation.');
  if (subject && !isValidId(subject)) badRequest(res, 'Select a valid subject.');
  if (subject && !(await Subject.findById(subject))) badRequest(res, 'Subject does not exist.');
  const quiz = await Quiz.create({
    title: title.trim(), description: String(description || '').trim(), subject: subject || undefined,
    stage: STAGES.includes(stage) ? stage : 'Prelims',
    difficulty: ['Easy', 'Moderate', 'Advanced'].includes(difficulty) ? difficulty : 'Moderate',
    published: published !== false, questions
  });
  res.status(201).json(quiz);
});

export const adminUpdateQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) notFound(res, 'Quiz not found.');
  const patch = allowed(req.body, ['title', 'description', 'subject', 'stage', 'difficulty', 'published', 'questions']);
  if (patch.title) patch.title = String(patch.title).trim();
  if (patch.stage && !STAGES.includes(patch.stage)) delete patch.stage;
  if (patch.difficulty && !['Easy', 'Moderate', 'Advanced'].includes(patch.difficulty)) delete patch.difficulty;
  if (patch.subject === '' || patch.subject === null) patch.subject = undefined;
  else if (patch.subject && !(await Subject.findById(patch.subject))) badRequest(res, 'Subject does not exist.');
  if (patch.questions !== undefined) {
    const cleaned = cleanQuestions(patch.questions);
    if (!cleaned) badRequest(res, 'Add at least one valid question with options, a correct answer and an explanation.');
    patch.questions = cleaned;
  }
  Object.assign(quiz, patch);
  await quiz.save();
  res.json(quiz);
});

export const adminDeleteQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) notFound(res, 'Quiz not found.');
  await Promise.all([
    quiz.deleteOne(),
    Progress.updateMany({}, { $pull: { quizAttempts: { quiz: quiz._id } } })
  ]);
  res.json({ message: 'Quiz deleted.' });
});

// ---------- Users ----------
export const adminListUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select('name email role createdAt').sort({ createdAt: -1 }).lean();
  res.json(users);
});

export const adminUpdateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!['student', 'admin'].includes(role)) badRequest(res, 'Role must be student or admin.');
  const user = await User.findById(req.params.id);
  if (!user) notFound(res, 'User not found.');
  if (String(user._id) === String(req.user._id) && role !== 'admin') badRequest(res, 'You cannot remove your own admin access.');
  if (user.role === 'admin' && role === 'student') {
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount <= 1) badRequest(res, 'At least one admin account is required.');
  }
  user.role = role;
  await user.save();
  res.json({ id: user._id, name: user.name, email: user.email, role: user.role });
});
