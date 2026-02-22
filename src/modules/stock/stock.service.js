import mongoose from 'mongoose';
import stockRepository from './stock.repository.js';

class StockService {
  async createStockEntry(data) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      let totalCost = 0;

      for (const item of data.items) {
        const product = await stockRepository.findProductById(
          item.productId,
          session
        );

        if (!product) {
          throw new Error('Product not found');
        }

        const newStock = product.stock + item.quantity;

        await stockRepository.updateProductStock(
          product._id,
          newStock,
          item.costPerUnit,
          session
        );

        await stockRepository.createStockMovement(
          {
            productId: product._id,
            type: 'purchase',
            quantity: item.quantity,
            referenceId: null
          },
          session
        );

        totalCost += item.quantity * item.costPerUnit;
      }

      const stockEntry = await stockRepository.createStockEntry(
        {
          ...data,
          totalCost
        },
        session
      );

      await session.commitTransaction();
      session.endSession();

      return stockEntry[0];
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }
}

export default new StockService();