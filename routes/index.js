const express = require('express');
const router = express.Router();
const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

// homepage: list suppliers (for filter) and products
router.get('/', async (req, res) => {
  const suppliers = await Supplier.find().sort({ name: 1 });
  const products = await Product.find().populate('supplierId').sort({ createdAt: -1 });
  res.render('index', { suppliers, products, q: '', selectedSupplier: '' });
});

// search/filter
router.get('/search', async (req, res) => {
  const { q = '', supplierId = '' } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (supplierId) filter.supplierId = supplierId;

  const suppliers = await Supplier.find().sort({ name: 1 });
  const products = await Product.find(filter).populate('supplierId');
  res.render('index', { suppliers, products, q, selectedSupplier: supplierId });
});

module.exports = router;
