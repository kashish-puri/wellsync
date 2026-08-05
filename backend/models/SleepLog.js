import mongoose from 'mongoose';

const sleepLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    sleepTime: {
      type: Date,
      required: [true, 'Please select bedtime']
    },
    wakeTime: {
      type: Date,
      required: [true, 'Please select wake time']
    },
    durationHours: {
      type: Number,
      required: true,
      min: 0,
      max: 24
    },
    quality: {
      type: String,
      enum: ['Excellent', 'Good', 'Fair', 'Poor'],
      default: 'Good'
    },
    interruptions: {
      type: Number,
      default: 0,
      min: 0
    },
    notes: {
      type: String,
      default: '',
      maxlength: [500, 'Notes cannot exceed 500 characters']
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

const SleepLog = mongoose.model('SleepLog', sleepLogSchema);

export default SleepLog;
