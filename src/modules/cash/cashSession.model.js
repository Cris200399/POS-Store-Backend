import mongoose from 'mongoose';

const denominationSchema = new mongoose.Schema({
  bills: {
    200: { type: Number, default: 0 },
    100: { type: Number, default: 0 },
    50: { type: Number, default: 0 },
    20: { type: Number, default: 0 },
    10: { type: Number, default: 0 }
  },
  coins: {
    5: { type: Number, default: 0 },
    2: { type: Number, default: 0 },
    1: { type: Number, default: 0 },
    0.5: { type: Number, default: 0 }
  }
});

const cashSessionSchema = new mongoose.Schema(
  {
    openedAt: {
      type: Date,
      default: Date.now
    },
    closedAt: Date,
    openingAmount: {
      type: Number,
      required: true
    },
    closingAmount: Number,
    countedDenominations: denominationSchema,
    difference: Number,
    status: {
      type: String,
      enum: ['open', 'closed'],
      default: 'open'
    }
  },
  { timestamps: true }
);

const CashSession = mongoose.model('CashSession', cashSessionSchema);

export default CashSession;