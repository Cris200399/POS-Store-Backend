import cashService from './cash.service.js';

class CashController {
  async open(req, res) {
    try {
      const session = await cashService.openSession(
        req.body.openingAmount
      );
      res.status(201).json(session);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async close(req, res) {
    try {
      const session = await cashService.closeSession(
        req.params.id,
        req.body.denominations
      );
      res.json(session);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async getOpen(req, res) {
    const session = await cashService.getOpenSession();
    res.json(session);
  }
}

export default new CashController();