const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

// Lấy danh sách sản phẩm
exports.index = async (req, res) => {
  const products = await Product.find().populate('supplierId').sort({ createdAt: -1 });
  res.render('products/index', { products, currentUser: req.user });
};

// Form thêm mới
exports.showNew = async (req, res) => {
  const suppliers = await Supplier.find().sort({ name: 1 });
  res.render('products/form', { product: null, suppliers, error: null });
};

// Tạo mới
exports.create = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.create({ name, price: Number(price), quantity: Number(quantity), supplierId });
    res.redirect('/products');
  } catch (err) {
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.render('products/form', { product: req.body, suppliers, error: err.message });
  }
};

// Form chỉnh sửa
exports.showEdit = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find().sort({ name: 1 });
  if (!product) return res.status(404).send('Product not found');
  res.render('products/form', { product, suppliers, error: null });
};

// Cập nhật
exports.update = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.findByIdAndUpdate(req.params.id, {
      name,
      price: Number(price),
      quantity: Number(quantity),
      supplierId
    });
    res.redirect('/products');
  } catch (err) {
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.render('products/form', { product: { ...req.body, _id: req.params.id }, suppliers, error: err.message });
  }
};

// Xóa
exports.remove = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
