import Sale from './sale.model.js';
import Product from '../product/product.model.js';
import StockMovement from '../stock/stockMovement.model.js';

class SaleRepository {
  async createSale(data, session) {
    return await Sale.create([data], { session });
  }

  async findById(id) {
    return await Sale.findById(id);
  }

  async updateSale(id, data, session) {
    return await Sale.findByIdAndUpdate(id, data, {
      new: true,
      session
    });
  }

  async findProductById(productId, session) {
    return await Product.findById(productId).session(session);
  }

  async updateProductStock(productId, newStock, session) {
    return await Product.findByIdAndUpdate(
      productId,
      { stock: newStock },
      { session }
    );
  }

  async createStockMovement(data, session) {
    return await StockMovement.create([data], { session });
  }

  async getNextSequence() {
    const lastSale = await Sale.findOne().sort({ sequenceNumber: -1 });
    return lastSale ? lastSale.sequenceNumber + 1 : 1;
  }
}

export default new SaleRepository();