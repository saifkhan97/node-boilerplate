const router = require('express').Router();
const controller = require('../controllers/auth.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/login', controller.login);
router.post('/refresh-token', controller.refreshToken);
router.post('/logout', auth, controller.logout);

module.exports = router;
