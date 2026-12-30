import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { completeLesson, getMyProgress } from '../controllers/progressController.js';
const router = Router();
router.use(protect);
router.get('/me', getMyProgress);
router.post('/lessons/:lessonId/complete', completeLesson);
export default router;
