const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const c = require('../controllers/user.controller');

router.post('/', c.create);
router.get('/', auth, c.getAll);
router.get('/:id', auth, c.getById);
router.put('/:id', auth, c.update);
router.delete('/:id', auth, c.delete);

module.exports = router;