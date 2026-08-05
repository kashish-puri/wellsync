import express from 'express';
import {
  getCycleSummary,
  createCycleLog,
  updateCycleSettings,
  deleteCycleLog
} from '../controllers/cycleController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All cycle routes require JWT authentication
router.use(protect);

router.get('/', getCycleSummary);
router.post('/', createCycleLog);
router.put('/settings', updateCycleSettings);
router.delete('/:id', deleteCycleLog);

export default router;
