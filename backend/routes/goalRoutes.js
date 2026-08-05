import express from 'express';
import {
  getGoals,
  createGoal,
  updateGoalProgress,
  updateGoal,
  deleteGoal,
  getGoalStats
} from '../controllers/goalController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All goal routes require JWT authentication
router.use(protect);

router.get('/stats/summary', getGoalStats);
router.route('/').get(getGoals).post(createGoal);
router.put('/:id/progress', updateGoalProgress);
router.route('/:id').put(updateGoal).delete(deleteGoal);

export default router;
