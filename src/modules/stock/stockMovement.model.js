import mongoose from 'mongoose';

const stockMovementSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  type: {
    type: String,
    enum: ['purchase', 'sale', 'sale_reversal', 'adjustment'],
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  referenceId: {
    type: mongoose.Schema.Types.ObjectId
  },
  date: {
    type: Date,
    default: Date.now
  }
});

const StockMovement = mongoose.model('StockMovement', stockMovementSchema);

export default StockMovement;