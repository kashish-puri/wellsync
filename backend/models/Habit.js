import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, 'Please enter a habit title'],
      trim: true
    },
    category: {
      type: String,
      enum: ['Health', 'Fitness', 'Mindfulness', 'Learning', 'Productivity'],
      default: 'Health'
    },
    icon: {
      type: String,
      default: '⚡'
    },
    frequency: {
      type: String,
      enum: ['Daily', 'Weekly'],
      default: 'Daily'
    },
    completedDates: [
      {
        type: String // Formatted date string: YYYY-MM-DD
      }
    ],
    currentStreak: {
      type: Number,
      default: 0
    },
    longestStreak: {
      type: Number,
      default: 0
    },
    isArchived: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const Habit = mongoose.model('Habit', habitSchema);

export default Habit;
