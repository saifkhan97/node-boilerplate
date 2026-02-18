const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  mobile: String,
  picture: String,
  password: String,
  refreshToken: { type: String }, // 👈 added
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false }
});
module.exports = mongoose.model('User', UserSchema);