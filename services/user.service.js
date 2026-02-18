const async = require('async');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

class UserService {

  // CREATE USER
  static async create(payload) {
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const user = new User({
      ...payload,
      password: hashedPassword
    });

    return await user.save();
  }

  // LIST USERS WITH PAGINATION (waterfall for multiple queries)
  static async list(query = {}) {
    // 1️⃣ Pagination params
    const page = Math.max(parseInt(query.page) || 1, 1);
    const limit = Math.max(parseInt(query.limit) || 10, 1);
    const skip = (page - 1) * limit;

    // Common filter
    const filter = { isDeleted: false };

    // 2️⃣ WATERFALL STEP 1 → Count
    const total = await User.countDocuments(filter);

    // 3️⃣ WATERFALL STEP 2 → Fetch users
    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    // 4️⃣ Final response
    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      users
    };
}

  // GET USER BY ID
  static async getById(id) {
    return await User.findById(id).select('-password');
  }

  // UPDATE USER
  static async update(id, payload) {
    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, 10);
    }

    return await User.findByIdAndUpdate(
      id,
      payload,
      { new: true }
    ).select('-password');
  }

  // SOFT DELETE USER
  static async delete(id) {
    await User.findByIdAndUpdate(id, { isDeleted: true });
    return { message: 'Deleted successfully' };
  }
}

module.exports = UserService;
