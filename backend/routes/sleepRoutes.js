import express from 'express';
import {
  getSleepLogs,
  createSleepLog,
  deleteSleepLog,
  getSleepAnalytics
} from '../controllers/sleepController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All sleep routes require JWT authentication
router.use(protect);

router.get('/analytics', getSleepAnalytics);
router.route('/').get(getSleepLogs).post(createSleepLog);
router.route('/:id').delete(deleteSleepLog);

export default router;
