import mongoose from 'mongoose';
import saleRepository from './sale.repository.js';
import cashRepository from '../cash/cash.repository.js';

class SaleService {
  async createSale(data) {
    const openSession = await cashRepository.findOpenSession();
    if (!openSession)
      throw new Error('No open cash session found');
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      let total = 0;
      const processedItems = [];

      const sequenceNumber = await saleRepository.getNextSequence();

      for (const item of data.items) {
        const product = await saleRepository.findProductById(
          item.productId,
          session
        );

        if (!product) throw new Error('Product not found');

        if (product.stock < item.quantity)
          throw new Error(`Insufficient stock for ${product.name}`);

        const subtotal = item.quantity * product.price;
        const profit = item.quantity * (product.price - product.cost);

        total += subtotal;

        await saleRepository.updateProductStock(
          product._id,
          product.stock - item.quantity,
          session
        );

        await saleRepository.createStockMovement(
          {
            productId: product._id,
            type: 'sale',
            quantity: item.quantity,
            referenceId: null
          },
          session
        );

        processedItems.push({
          productId: product._id,
          quantity: item.quantity,
          salePrice: product.price,
          costAtSaleTime: product.cost,
          subtotal,
          profit
        });
      }

      const sale = await saleRepository.createSale(
        {
          cashSessionId: openSession._id,
          sequenceNumber,
          ticketNumber: `T-${sequenceNumber}`,
          items: processedItems,
          payments: data.payments,
          total
        },
        session
      );

      await session.commitTransaction();
      session.endSession();

      return sale[0];
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  async voidSale(saleId, reason) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const sale = await saleRepository.findById(saleId);
      if (!sale) throw new Error('Sale not found');
      if (sale.status === 'voided')
        throw new Error('Sale already voided');

      for (const item of sale.items) {
        const product = await saleRepository.findProductById(
          item.productId,
          session
        );

        await saleRepository.updateProductStock(
          product._id,
          product.stock + item.quantity,
          session
        );

        await saleRepository.createStockMovement(
          {
            productId: product._id,
            type: 'sale_reversal',
            quantity: item.quantity,
            referenceId: sale._id
          },
          session
        );
      }

      const updated = await saleRepository.updateSale(
        sale._id,
        {
          status: 'voided',
          voidReason: reason,
          voidedAt: new Date()
        },
        session
      );

      await session.commitTransaction();
      session.endSession();

      return updated;
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  }

  async voidAndCloneSale(saleId, reason) {
    const voided = await this.voidSale(saleId, reason);

    const clone = {
      items: voided.items.map(i => ({
        productId: i.productId,
        quantity: i.quantity
      })),
      payments: [],
      clonedFrom: voided._id
    };

    return clone;
  }
}

export default new SaleService();