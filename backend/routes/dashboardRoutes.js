import express from 'express';
import {
  getTodaySummary,
  logWaterIntake,
  updateQuickLog,
  getWeeklyCharts
} from '../controllers/dashboardController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All dashboard routes are protected with JWT authentication
router.use(protect);

router.get('/today', getTodaySummary);
router.post('/water/log', logWaterIntake);
router.post('/quick-log', updateQuickLog);
router.get('/weekly-charts', getWeeklyCharts);

export default router;
