import express from 'express';
import {
  getWorkouts,
  createWorkout,
  getWorkoutById,
  updateWorkout,
  deleteWorkout,
  getWorkoutStats
} from '../controllers/workoutController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All workout routes require JWT authentication
router.use(protect);

router.get('/stats/summary', getWorkoutStats);
router.route('/').get(getWorkouts).post(createWorkout);
router.route('/:id').get(getWorkoutById).put(updateWorkout).delete(deleteWorkout);

export default router;
