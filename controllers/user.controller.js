const UserService = require('../services/user.service');

exports.create = async (req, res, next) => {
  try {
    const user = await UserService.create(req.body);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const result = await UserService.list(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const user = await UserService.getById(req.params.id);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const user = await UserService.update(req.params.id, req.body);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const result = await UserService.delete(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};
