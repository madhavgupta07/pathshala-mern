import { Router } from 'express';
import { protect, requireAdmin } from '../middleware/auth.js';
import {
  getOverview,
  adminListSubjects, adminCreateSubject, adminUpdateSubject, adminDeleteSubject,
  adminListTopics, adminCreateTopic, adminUpdateTopic, adminDeleteTopic,
  adminListLessons, adminCreateLesson, adminUpdateLesson, adminDeleteLesson,
  adminListQuizzes, adminCreateQuiz, adminUpdateQuiz, adminDeleteQuiz,
  adminListUsers, adminUpdateUserRole
} from '../controllers/adminController.js';

const router = Router();
router.use(protect, requireAdmin);

router.get('/overview', getOverview);

router.get('/subjects', adminListSubjects);
router.post('/subjects', adminCreateSubject);
router.put('/subjects/:id', adminUpdateSubject);
router.delete('/subjects/:id', adminDeleteSubject);

router.get('/topics', adminListTopics);
router.post('/topics', adminCreateTopic);
router.put('/topics/:id', adminUpdateTopic);
router.delete('/topics/:id', adminDeleteTopic);

router.get('/lessons', adminListLessons);
router.post('/lessons', adminCreateLesson);
router.put('/lessons/:id', adminUpdateLesson);
router.delete('/lessons/:id', adminDeleteLesson);

router.get('/quizzes', adminListQuizzes);
router.post('/quizzes', adminCreateQuiz);
router.put('/quizzes/:id', adminUpdateQuiz);
router.delete('/quizzes/:id', adminDeleteQuiz);

router.get('/users', adminListUsers);
router.patch('/users/:id/role', adminUpdateUserRole);

export default router;
