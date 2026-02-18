const async = require('async');
const Product = require('../models/Product');

exports.create = (req, res, next) => {
  async.waterfall([
    cb => cb(null, req.file?.path),
    (image, cb) => {
      const product = new Product({ ...req.body, image });
      product.save(cb);
    }
  ], (err, product) => {
    if (err) return next(err);
    res.json(product);
  });
};

exports.getAll = (req, res) =>
  Product.find().then(data => res.json(data));

exports.update = (req, res) =>
  Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then(data => res.json(data));

exports.delete = (req, res) =>
  Product.findByIdAndDelete(req.params.id)
    .then(() => res.json({ message: 'Deleted' }));