import stockService from './stock.service.js';

class StockController {
  async create(req, res) {
    try {
      const stockEntry = await stockService.createStockEntry(req.body);
      res.status(201).json(stockEntry);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

export default new StockController();