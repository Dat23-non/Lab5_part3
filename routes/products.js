const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const isAuthenticated = require('../middleware/auth');

router.get('/', productController.index);
router.get('/new', isAuthenticated, productController.showNew);
router.post('/', isAuthenticated, productController.create);
router.get('/:id/edit', isAuthenticated, productController.showEdit);
router.post('/:id/update', isAuthenticated, productController.update);
router.post('/:id/delete', isAuthenticated, productController.remove);

module.exports = router;
