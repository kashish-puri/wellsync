import express from 'express';
import {
  getJournals,
  createJournal,
  getJournalById,
  updateJournal,
  deleteJournal
} from '../controllers/journalController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All journal routes require JWT authentication
router.use(protect);

router.route('/').get(getJournals).post(createJournal);
router.route('/:id').get(getJournalById).put(updateJournal).delete(deleteJournal);

export default router;
