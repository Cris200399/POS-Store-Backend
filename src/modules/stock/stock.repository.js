import StockEntry from './stockEntry.model.js';
import StockMovement from './stockMovement.model.js';
import Product from '../product/product.model.js';

class StockRepository {
  async createStockEntry(data, session) {
    return await StockEntry.create([data], { session });
  }

  async createStockMovement(data, session) {
    return await StockMovement.create([data], { session });
  }

  async findProductById(productId, session) {
    return await Product.findById(productId).session(session);
  }

  async updateProductStock(productId, newStock, newCost, session) {
    return await Product.findByIdAndUpdate(
      productId,
      {
        stock: newStock,
        cost: newCost // actualizamos último costo conocido
      },
      { new: true, session }
    );
  }
}

export default new StockRepository();