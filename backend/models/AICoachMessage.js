import mongoose from 'mongoose';

const aiCoachMessageSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    sender: {
      type: String,
      enum: ['user', 'ai'],
      required: true
    },
    message: {
      type: String,
      required: true
    },
    suggestedActions: [
      {
        type: String
      }
    ],
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const AICoachMessage = mongoose.model('AICoachMessage', aiCoachMessageSchema);

export default AICoachMessage;
