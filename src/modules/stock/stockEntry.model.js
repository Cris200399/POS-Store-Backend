import mongoose from 'mongoose';

const stockEntrySchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      default: Date.now
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true
        },
        quantity: {
          type: Number,
          required: true
        },
        costPerUnit: {
          type: Number,
          required: true
        }
      }
    ],
    totalCost: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const StockEntry = mongoose.model('StockEntry', stockEntrySchema);

export default StockEntry;