import express from 'express';
import {
  getCommunityPosts,
  createCommunityPost,
  toggleLikePost,
  addCommentToPost,
  deleteCommunityPost,
  getChallenges,
  joinChallenge
} from '../controllers/communityController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All community routes require JWT authentication
router.use(protect);

router.get('/challenges', getChallenges);
router.post('/challenges/:id/join', joinChallenge);

router.route('/posts').get(getCommunityPosts).post(createCommunityPost);
router.post('/posts/:id/like', toggleLikePost);
router.post('/posts/:id/comments', addCommentToPost);
router.delete('/posts/:id', deleteCommunityPost);

export default router;
