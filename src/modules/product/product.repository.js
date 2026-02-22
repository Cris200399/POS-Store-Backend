import Product from './product.model.js';

class ProductRepository {
  async create(data) {
    return await Product.create(data);
  }

  async findAll() {
    return await Product.find().sort({ createdAt: -1 });
  }

  async findById(id) {
    return await Product.findById(id);
  }

  async findByBarcode(barcode) {
    return await Product.findOne({ barcode });
  }

  async update(id, data) {
    return await Product.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    });
  }

  async delete(id) {
    return await Product.findByIdAndDelete(id);
  }

  async updateStock(id, newStock, session = null) {
    return await Product.findByIdAndUpdate(
      id,
      { stock: newStock },
      { new: true, session }
    );
  }
}

export default new ProductRepository();