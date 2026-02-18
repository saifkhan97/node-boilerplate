const router = require('express').Router();
const upload = require('../middlewares/upload.middleware');
const auth = require('../middlewares/auth.middleware');
const c = require('../controllers/product.controller');

router.post('/', auth, upload.single('image'), c.create);
router.get('/', c.getAll);
router.put('/:id', auth, c.update);
router.delete('/:id', auth, c.delete);

module.exports = router;