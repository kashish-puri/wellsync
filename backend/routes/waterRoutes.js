import express from 'express';
import {
  getWaterLogs,
  addWaterLog,
  updateWaterGoal,
  deleteWaterLog,
  getWaterAnalytics
} from '../controllers/waterController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All water routes require JWT authentication
router.use(protect);

router.get('/analytics', getWaterAnalytics);
router.get('/', getWaterLogs);
router.post('/add', addWaterLog);
router.put('/goal', updateWaterGoal);
router.delete('/:id', deleteWaterLog);

export default router;
