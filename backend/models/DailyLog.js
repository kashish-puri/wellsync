import mongoose from 'mongoose';

const dailyLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    date: {
      type: String,
      required: true // Format: YYYY-MM-DD
    },
    waterIntake: {
      type: Number,
      default: 0, // in mL
      min: [0, 'Water intake cannot be negative']
    },
    waterGoal: {
      type: Number,
      default: 2500, // in mL
      min: [500, 'Water goal must be at least 500mL']
    },
    sleepHours: {
      type: Number,
      default: 0,
      min: [0, 'Sleep hours cannot be negative'],
      max: [24, 'Sleep hours cannot exceed 24']
    },
    sleepQuality: {
      type: String,
      enum: ['Excellent', 'Good', 'Fair', 'Poor'],
      default: 'Good'
    },
    moodScore: {
      type: Number,
      default: 7, // Scale 1 (Lowest) to 10 (Highest)
      min: 1,
      max: 10
    },
    workoutMinutes: {
      type: Number,
      default: 0,
      min: 0
    },
    caloriesBurned: {
      type: Number,
      default: 0,
      min: 0
    },
    habitsCompleted: {
      type: Number,
      default: 0,
      min: 0
    },
    habitsTotal: {
      type: Number,
      default: 5,
      min: 1
    },
    wellnessScore: {
      type: Number,
      default: 0
    },
    aiInsight: {
      type: String,
      default: 'Stay consistent! Hydration and regular sleep form the cornerstone of your daily energy.'
    }
  },
  {
    timestamps: true
  }
);

// Compound Unique Index: Ensures one daily log per user per date
dailyLogSchema.index({ user: 1, date: 1 }, { unique: true });

// Pre-Save Hook: Calculate composite Wellness Score (0 to 100)
dailyLogSchema.pre('save', function (next) {
  // 1. Water Score (20% max)
  const waterRatio = Math.min(this.waterIntake / (this.waterGoal || 2500), 1);
  const waterPts = waterRatio * 20;

  // 2. Sleep Score (20% max - 8 hours is target 100%)
  const sleepRatio = Math.min(this.sleepHours / 8, 1);
  const sleepPts = sleepRatio * 20;

  // 3. Workout Score (20% max - 45 mins is target 100%)
  const workoutRatio = Math.min(this.workoutMinutes / 45, 1);
  const workoutPts = workoutRatio * 20;

  // 4. Mood Score (20% max - scale 1-10)
  const moodPts = (this.moodScore / 10) * 20;

  // 5. Habit Score (20% max)
  const habitRatio = this.habitsTotal > 0 ? Math.min(this.habitsCompleted / this.habitsTotal, 1) : 0;
  const habitPts = habitRatio * 20;

  // Calculate rounded total
  this.wellnessScore = Math.round(waterPts + sleepPts + workoutPts + moodPts + habitPts);
  next();
});

const DailyLog = mongoose.model('DailyLog', dailyLogSchema);

export default DailyLog;
