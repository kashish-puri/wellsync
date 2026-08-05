import express from 'express';
import {
  getVitalitySummary,
  createVitalityLog,
  deleteVitalityLog
} from '../controllers/vitalityController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All vitality routes require JWT authentication
router.use(protect);

router.get('/', getVitalitySummary);
router.post('/', createVitalityLog);
router.delete('/:id', deleteVitalityLog);

export default router;
