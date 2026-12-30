import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { listQuizzes, getQuiz, submitQuiz } from '../controllers/quizController.js';
const router = Router();
router.get('/', protect, listQuizzes);
router.get('/:id', protect, getQuiz);
router.post('/:id/submit', protect, submitQuiz);
export default router;
