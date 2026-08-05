import mongoose from 'mongoose';

const communityPostSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    authorName: {
      type: String,
      required: true
    },
    isAnonymous: {
      type: Boolean,
      default: false
    },
    content: {
      type: String,
      required: [true, 'Please enter post content'],
      maxlength: [1000, 'Post content cannot exceed 1000 characters']
    },
    category: {
      type: String,
      enum: ['General', 'Workout Victory', 'Habit Milestone', 'Mindfulness', 'Motivation'],
      default: 'General'
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],
    comments: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
        },
        authorName: {
          type: String,
          required: true
        },
        text: {
          type: String,
          required: true,
          maxlength: [500, 'Comment cannot exceed 500 characters']
        },
        createdAt: {
          type: Date,
          default: Date.now
        }
      }
    ]
  },
  {
    timestamps: true
  }
);

const CommunityPost = mongoose.model('CommunityPost', communityPostSchema);

export default CommunityPost;
