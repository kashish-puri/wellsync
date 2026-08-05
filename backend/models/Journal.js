import mongoose from 'mongoose';

const journalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, 'Please enter a journal title'],
      trim: true
    },
    content: {
      type: String,
      required: [true, 'Journal content cannot be empty']
    },
    tags: [
      {
        type: String,
        trim: true
      }
    ],
    mood: {
      type: String,
      enum: ['Ecstatic', 'Happy', 'Calm', 'Neutral', 'Sad', 'Anxious', 'Stressed'],
      default: 'Calm'
    },
    aiSummary: {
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

// Index for fast text search across title and content
journalSchema.index({ title: 'text', content: 'text' });

const Journal = mongoose.model('Journal', journalSchema);

export default Journal;
