import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, 'Please enter a goal title'],
      trim: true
    },
    category: {
      type: String,
      enum: ['Fitness', 'Mental Wellness', 'Hydration', 'Sleep', 'Habits', 'Weight/Body', 'Custom'],
      default: 'Fitness'
    },
    targetValue: {
      type: Number,
      required: [true, 'Please enter a target value'],
      min: [1, 'Target value must be greater than 0']
    },
    currentValue: {
      type: Number,
      default: 0,
      min: 0
    },
    unit: {
      type: String,
      default: 'units',
      trim: true
    },
    deadline: {
      type: Date
    },
    status: {
      type: String,
      enum: ['In Progress', 'Achieved', 'Paused'],
      default: 'In Progress'
    }
  },
  {
    timestamps: true
  }
);

// Pre-save hook: auto-update status to Achieved if target met
goalSchema.pre('save', function (next) {
  if (this.currentValue >= this.targetValue && this.status !== 'Achieved') {
    this.status = 'Achieved';
  }
  next();
});

const Goal = mongoose.model('Goal', goalSchema);

export default Goal;
