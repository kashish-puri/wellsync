import express from 'express';
import {
  getHabits,
  createHabit,
  toggleHabitCompletion,
  updateHabit,
  deleteHabit,
  getHabitStats
} from '../controllers/habitController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All habit routes require JWT authentication
router.use(protect);

router.get('/stats/summary', getHabitStats);
router.route('/').get(getHabits).post(createHabit);
router.post('/:id/toggle', toggleHabitCompletion);
router.route('/:id').put(updateHabit).delete(deleteHabit);

export default router;
