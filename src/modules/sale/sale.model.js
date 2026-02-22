import mongoose from 'mongoose';

const saleItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  salePrice: {
    type: Number,
    required: true
  },
  costAtSaleTime: {
    type: Number,
    required: true
  },
  subtotal: Number,
  profit: Number
});

const paymentSchema = new mongoose.Schema({
  methodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PaymentMethod',
    required: true
  },
  amount: {
    type: Number,
    required: true
  }
});

const saleSchema = new mongoose.Schema(
  {
    ticketNumber: String,
    sequenceNumber: Number,
    items: [saleItemSchema],
    payments: [paymentSchema],
    total: Number,
    status: {
      type: String,
      enum: ['completed', 'voided'],
      default: 'completed'
    },
    voidReason: String,
    voidedAt: Date,
    clonedFrom: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sale'
    }
  },
  {
    timestamps: true
  }
);

const Sale = mongoose.model('Sale', saleSchema);

export default Sale;