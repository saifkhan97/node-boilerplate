const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
  name: String,
  image: String,
  description: String,
  price: Number,
  stock: Number
});
module.exports = mongoose.model('Product', ProductSchema);