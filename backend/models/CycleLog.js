import mongoose from 'mongoose';

const cycleLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    startDate: {
      type: Date,
      required: [true, 'Please select period start date']
    },
    endDate: {
      type: Date
    },
    flow: {
      type: String,
      enum: ['Light', 'Medium', 'Heavy', 'Spotting'],
      default: 'Medium'
    },
    symptoms: [
      {
        type: String
      }
    ],
    notes: {
      type: String,
      default: '',
      maxlength: [500, 'Notes cannot exceed 500 characters']
    }
  },
  {
    timestamps: true
  }
);

const CycleLog = mongoose.model('CycleLog', cycleLogSchema);

export default CycleLog;
