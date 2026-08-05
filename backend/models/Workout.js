import mongoose from 'mongoose';

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    type: {
      type: String,
      required: [true, 'Please select a workout type'],
      enum: [
        'Gym',
        'Running',
        'Walking',
        'Cycling',
        'Swimming',
        'Yoga',
        'Pilates',
        'Stretching',
        'HIIT',
        'Sports',
        'Home Workout',
        'Custom Activity'
      ],
      default: 'Gym'
    },
    name: {
      type: String,
      required: [true, 'Please enter a workout title'],
      trim: true
    },
    durationMinutes: {
      type: Number,
      required: [true, 'Please enter workout duration in minutes'],
      min: [1, 'Duration must be at least 1 minute']
    },
    caloriesBurned: {
      type: Number,
      default: 0,
      min: 0
    },
    intensity: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium'
    },
    moodBefore: {
      type: Number,
      min: 1,
      max: 10,
      default: 7
    },
    moodAfter: {
      type: Number,
      min: 1,
      max: 10,
      default: 8
    },
    notes: {
      type: String,
      default: '',
      maxlength: [500, 'Notes cannot exceed 500 characters']
    },
    imageUrl: {
      type: String,
      default: ''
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

const Workout = mongoose.model('Workout', workoutSchema);

export default Workout;
