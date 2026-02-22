import CashSession from './cashSession.model.js';

class CashRepository {
  async findOpenSession() {
    return await CashSession.findOne({ status: 'open' });
  }

  async createSession(data) {
    return await CashSession.create(data);
  }

  async closeSession(id, data) {
    return await CashSession.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async findById(id) {
    return await CashSession.findById(id);
  }
}

export default new CashRepository();