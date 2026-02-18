const AuthService = require('../services/auth.service');

exports.login = async (req, res, next) => {
  try {
    const data = await AuthService.login(req.body);

    res.json({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      user: {
        id: data.user._id,
        name: data.user.name,
        email: data.user.email,
        isActive: data.user.isActive
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.refreshToken = async (req, res, next) => {
  try {
    const data = await AuthService.refreshToken(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.logout = async (req, res, next) => {
  try {
    const data = await AuthService.logout(req.user.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};
