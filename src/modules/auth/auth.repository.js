import User from './user.model.js';

class AuthRepository {
  async findByEmail(email) {
    return await User.findOne({ email }).select('+password');
  }

  async findById(id) {
    return await User.findById(id);
  }

  async create(data) {
    return await User.create(data);
  }

  async emailExists(email) {
    return await User.findOne({ email });
  }
}

export default new AuthRepository();