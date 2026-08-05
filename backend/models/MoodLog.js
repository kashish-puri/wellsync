import mongoose from 'mongoose';

const moodLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    moodScore: {
      type: Number,
      required: [true, 'Please provide a mood rating'],
      min: 1,
      max: 10,
      default: 7
    },
    energyLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      default: 7
    },
    stressLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      default: 3
    },
    anxietyLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      default: 2
    },
    triggers: [
      {
        type: String,
        trim: true
      }
    ],
    notes: {
      type: String,
      default: '',
      maxlength: [1000, 'Notes cannot exceed 1000 characters']
    },
    date: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const MoodLog = mongoose.model('MoodLog', moodLogSchema);

export default MoodLog;
