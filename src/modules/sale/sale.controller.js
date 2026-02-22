import saleService from './sale.service.js';

class SaleController {
  async create(req, res) {
    try {
      const sale = await saleService.createSale(req.body);
      res.status(201).json(sale);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async void(req, res) {
    try {
      const sale = await saleService.voidSale(
        req.params.id,
        req.body.reason
      );
      res.json(sale);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async voidAndClone(req, res) {
    try {
      const result = await saleService.voidAndCloneSale(
        req.params.id,
        req.body.reason
      );
      res.json(result);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

export default new SaleController();