import cashRepository from './cash.repository.js';

class CashService {
  calculateDenominationsTotal(denominations) {
    let total = 0;

    for (const value in denominations.bills) {
      total += value * denominations.bills[value];
    }

    for (const value in denominations.coins) {
      total += value * denominations.coins[value];
    }

    return total;
  }

  async openSession(openingAmount) {
    const existing = await cashRepository.findOpenSession();

    if (existing) {
      throw new Error('There is already an open cash session');
    }

    return await cashRepository.createSession({
      openingAmount
    });
  }

  async closeSession(id, denominations) {
    const session = await cashRepository.findById(id);

    if (!session) throw new Error('Cash session not found');
    if (session.status === 'closed')
      throw new Error('Cash session already closed');

    const countedTotal =
      this.calculateDenominationsTotal(denominations);

    const difference = countedTotal - session.openingAmount;

    return await cashRepository.closeSession(id, {
      closedAt: new Date(),
      closingAmount: countedTotal,
      countedDenominations: denominations,
      difference,
      status: 'closed'
    });
  }

  async getOpenSession() {
    return await cashRepository.findOpenSession();
  }
}

export default new CashService();