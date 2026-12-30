import asyncHandler from 'express-async-handler';
import Progress from '../models/Progress.js';
import Lesson from '../models/Lesson.js';

export const completeLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.lessonId);
  if (!lesson) { res.status(404); throw new Error('Lesson not found.'); }
  const progress = await Progress.findOneAndUpdate(
    { user: req.user._id },
    { $addToSet: { completedLessons: lesson._id } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  res.json({ completedLessons: progress.completedLessons.length });
});

export const getMyProgress = asyncHandler(async (req, res) => {
  const progress = await Progress.findOne({ user: req.user._id }).populate('completedLessons', 'title slug subject').populate('quizAttempts.quiz', 'title');
  if (!progress) return res.json({ completedLessons: [], quizAttempts: [], summary: { lessonsCompleted: 0, quizzesAttempted: 0, accuracy: null } });
  const attempts = progress.quizAttempts;
  const totalCorrect = attempts.reduce((sum, a) => sum + a.score, 0);
  const totalQuestions = attempts.reduce((sum, a) => sum + a.total, 0);
  res.json({ completedLessons: progress.completedLessons, quizAttempts: attempts, summary: { lessonsCompleted: progress.completedLessons.length, quizzesAttempted: attempts.length, accuracy: totalQuestions ? Math.round(totalCorrect / totalQuestions * 100) : null } });
});
