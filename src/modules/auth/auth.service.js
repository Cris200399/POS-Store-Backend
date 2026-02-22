import jwt from 'jsonwebtoken';
import authRepository from './auth.repository.js';

class AuthService {
  #generateToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '8h'
    });
  }

  async register(data) {
    const exists = await authRepository.emailExists(data.email);
    if (exists) throw new Error('Email already registered');

    const user = await authRepository.create(data);

    const token = this.#generateToken({ id: user._id, role: user.role });

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  }

  async login(email, password) {
    const user = await authRepository.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');

    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw new Error('Invalid credentials');

    if (!user.isActive) throw new Error('Account is disabled');

    const token = this.#generateToken({ id: user._id, role: user.role });

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  }

  async getProfile(userId) {
    const user = await authRepository.findById(userId);
    if (!user) throw new Error('User not found');
    return user;
  }
}

export default new AuthService();