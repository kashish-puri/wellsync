import express from 'express';
import {
  getMoodLogs,
  createMoodLog,
  deleteMoodLog,
  getMoodAnalytics
} from '../controllers/moodController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All mood routes require JWT authentication
router.use(protect);

router.get('/analytics', getMoodAnalytics);
router.route('/').get(getMoodLogs).post(createMoodLog);
router.route('/:id').delete(deleteMoodLog);

export default router;
