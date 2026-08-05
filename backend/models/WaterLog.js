import mongoose from 'mongoose';

const waterLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    amountMl: {
      type: Number,
      required: [true, 'Please provide water intake amount'],
      min: [1, 'Water intake must be greater than 0']
    },
    containerType: {
      type: String,
      enum: ['Glass (250mL)', 'Bottle (500mL)', 'Flask (750mL)', 'Custom'],
      default: 'Glass (250mL)'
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

const WaterLog = mongoose.model('WaterLog', waterLogSchema);

export default WaterLog;
