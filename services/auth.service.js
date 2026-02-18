const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const {
  generateAccessToken,
  generateRefreshToken
} = require('../utils/token.util');

class AuthService {

  static async login({ email, password }) {
    const user = await User.findOne({ email, isDeleted: false });
    if (!user) throw new Error('Invalid email or password');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid email or password');

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user._id);

    user.refreshToken = refreshToken;
    await user.save();

    return {
      accessToken,
      refreshToken,
      user
    };
  }

  static async refreshToken({ refreshToken }) {
    if (!refreshToken) throw new Error('Refresh token required');

    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch {
      throw new Error('Invalid refresh token');
    }

    const user = await User.findOne({ _id: decoded.id, refreshToken });
    if (!user) throw new Error('Refresh token expired');

    const accessToken = generateAccessToken(user);
    return { accessToken };
  }

  static async logout(userId) {
    await User.findByIdAndUpdate(userId, { refreshToken: null });
    return { message: 'Logged out successfully' };
  }
}

module.exports = AuthService;
