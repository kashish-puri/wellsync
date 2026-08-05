import mongoose from 'mongoose';

const vitalityLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    energyLevel: {
      type: Number, // 1 to 10 scale
      required: true,
      min: 1,
      max: 10,
      default: 7
    },
    muscleSoreness: {
      type: String,
      enum: ['None', 'Mild', 'Moderate', 'Severe'],
      default: 'Mild'
    },
    strengthTrainingVolume: {
      type: Number, // In kg or reps completed today
      default: 0
    },
    recoveryScore: {
      type: Number, // 0 to 100%
      default: 80
    },
    notes: {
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

const VitalityLog = mongoose.model('VitalityLog', vitalityLogSchema);

export default VitalityLog;
