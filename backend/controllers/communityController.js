import CommunityPost from '../models/CommunityPost.js';
import Challenge from '../models/Challenge.js';

/**
 * @desc    Get community feed posts
 * @route   GET /api/community/posts
 * @access  Private
 */
export const getCommunityPosts = async (req, res, next) => {
  try {
    const { category } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    const posts = await CommunityPost.find(query).sort({ createdAt: -1 });

    const formattedPosts = posts.map((p) => {
      const obj = p.toObject();
      const isLikedByMe = p.likes.some((id) => id.toString() === req.user._id.toString());
      const isMyPost = p.user.toString() === req.user._id.toString();

      return {
        ...obj,
        likesCount: p.likes.length,
        commentsCount: p.comments.length,
        isLikedByMe,
        isMyPost
      };
    });

    res.json({
      success: true,
      count: formattedPosts.length,
      data: formattedPosts
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a public community post
 * @route   POST /api/community/posts
 * @access  Private
 */
export const createCommunityPost = async (req, res, next) => {
  try {
    const { content, category, isAnonymous } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please enter post content'
      });
    }

    const authorName = isAnonymous ? 'Anonymous Companion' : req.user.name;

    const post = await CommunityPost.create({
      user: req.user._id,
      authorName,
      isAnonymous: Boolean(isAnonymous),
      content: content.trim(),
      category: category || 'General'
    });

    res.status(201).json({
      success: true,
      message: 'Post published to community!',
      data: {
        ...post.toObject(),
        likesCount: 0,
        commentsCount: 0,
        isLikedByMe: false,
        isMyPost: true
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle like on a post
 * @route   POST /api/community/posts/:id/like
 * @access  Private
 */
export const toggleLikePost = async (req, res, next) => {
  try {
    const post = await CommunityPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    const userIdStr = req.user._id.toString();
    const alreadyLiked = post.likes.some((id) => id.toString() === userIdStr);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userIdStr);
    } else {
      post.likes.push(req.user._id);
    }

    await post.save();

    res.json({
      success: true,
      isLiked: !alreadyLiked,
      likesCount: post.likes.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add comment to a post
 * @route   POST /api/community/posts/:id/comments
 * @access  Private
 */
export const addCommentToPost = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Please enter a comment' });
    }

    const post = await CommunityPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    post.comments.push({
      user: req.user._id,
      authorName: req.user.name,
      text: text.trim()
    });

    await post.save();

    res.status(201).json({
      success: true,
      comments: post.comments
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete post
 * @route   DELETE /api/community/posts/:id
 * @access  Private
 */
export const deleteCommunityPost = async (req, res, next) => {
  try {
    const post = await CommunityPost.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found or unauthorized' });
    }

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get active community challenges
 * @route   GET /api/community/challenges
 * @access  Private
 */
export const getChallenges = async (req, res, next) => {
  try {
    let challenges = await Challenge.find().sort({ createdAt: -1 });

    // Seed default challenges if empty
    if (challenges.length === 0) {
      challenges = await Challenge.create([
        {
          title: '7-Day Hydration Sprint',
          description: 'Reach 2,500 mL water goal for 7 consecutive days.',
          category: 'Hydration',
          durationDays: 7
        },
        {
          title: '100k Steps Monthly Challenge',
          description: 'Stay active and complete 100,000 total steps this month.',
          category: 'Fitness',
          durationDays: 30
        },
        {
          title: 'Daily Mindfulness Reset',
          description: 'Log 5 minutes of meditation or breathing daily.',
          category: 'Mindfulness',
          durationDays: 14
        }
      ]);
    }

    const userIdStr = req.user._id.toString();

    const formattedChallenges = challenges.map((c) => ({
      ...c.toObject(),
      participantsCount: c.participants.length,
      isJoinedByMe: c.participants.some((id) => id.toString() === userIdStr)
    }));

    res.json({
      success: true,
      data: formattedChallenges
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Join a community challenge
 * @route   POST /api/community/challenges/:id/join
 * @access  Private
 */
export const joinChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }

    const userIdStr = req.user._id.toString();
    const alreadyJoined = challenge.participants.some((id) => id.toString() === userIdStr);

    if (!alreadyJoined) {
      challenge.participants.push(req.user._id);
      await challenge.save();
    }

    res.json({
      success: true,
      message: 'Joined challenge successfully!',
      participantsCount: challenge.participants.length
    });
  } catch (error) {
    next(error);
  }
};
