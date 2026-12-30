import asyncHandler from 'express-async-handler';
import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';
import Subject from '../models/Subject.js';

export const listQuizzes = asyncHandler(async (req, res) => {
  const filter = { published: true };
  if (req.query.subject) {
    const subject = await Subject.findOne({ slug: req.query.subject, published: true }).select('_id');
    if (!subject) return res.json([]);
    filter.subject = subject._id;
  }
  if (req.query.stage && ['Prelims', 'Mains'].includes(req.query.stage)) {
    filter.stage = { $in: [req.query.stage, 'Prelims & Mains'] };
  }
  const quizzes = await Quiz.find(filter).select('title description stage difficulty questions subject').populate('subject', 'name slug').lean();
  res.json(quizzes.map(q => ({ ...q, questionCount: q.questions.length, questions: undefined })));
});

export const getQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findOne({ _id: req.params.id, published: true }).select('-questions.correctIndex -questions.explanation');
  if (!quiz) { res.status(404); throw new Error('Quiz not found.'); }
  res.json(quiz);
});

export const submitQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findOne({ _id: req.params.id, published: true });
  if (!quiz) { res.status(404); throw new Error('Quiz not found.'); }
  const answers = Array.isArray(req.body.answers) ? req.body.answers : [];
  const results = quiz.questions.map(q => {
    const answer = answers.find(a => String(a.questionId) === String(q._id));
    const selectedIndex = Number.isInteger(answer?.selectedIndex) ? answer.selectedIndex : -1;
    return { questionId: q._id, selectedIndex, correct: selectedIndex === q.correctIndex, correctIndex: q.correctIndex, explanation: q.explanation };
  });
  const score = results.filter(r => r.correct).length;
  const progress = await Progress.findOneAndUpdate(
    { user: req.user._id },
    { $push: { quizAttempts: { quiz: quiz._id, score, total: quiz.questions.length, answers: results.map(({ questionId, selectedIndex, correct }) => ({ questionId, selectedIndex, correct })) } } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  res.json({ score, total: quiz.questions.length, percentage: Math.round(score / quiz.questions.length * 100), results, attemptId: progress.quizAttempts.at(-1)._id });
});
