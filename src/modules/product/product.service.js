import productRepository from './product.repository.js';

class ProductService {
  async createProduct(data) {
    const existing = await productRepository.findByBarcode(data.barcode);

    if (existing) {
      throw new Error('Product with this barcode already exists');
    }

    return await productRepository.create(data);
  }

  async getAllProducts() {
    return await productRepository.findAll();
  }

  async getProductById(id) {
    const product = await productRepository.findById(id);

    if (!product) {
      throw new Error('Product not found');
    }

    return product;
  }

  async updateProduct(id, data) {
    const updated = await productRepository.update(id, data);

    if (!updated) {
      throw new Error('Product not found');
    }

    return updated;
  }

  async deleteProduct(id) {
    const deleted = await productRepository.delete(id);

    if (!deleted) {
      throw new Error('Product not found');
    }

    return deleted;
  }
}

export default new ProductService();