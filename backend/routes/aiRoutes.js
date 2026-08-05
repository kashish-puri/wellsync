import express from 'express';
import {
  getAIDailyInsight,
  getAIChatHistory,
  sendAIChatMessage,
  clearAIChatHistory
} from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All AI routes require JWT authentication
router.use(protect);

router.get('/daily-insight', getAIDailyInsight);
router.route('/chat').get(getAIChatHistory).post(sendAIChatMessage).delete(clearAIChatHistory);

export default router;
