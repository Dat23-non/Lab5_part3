const Supplier = require('../models/Supplier');

// Lấy danh sách nhà cung cấp
exports.getAll = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('suppliers/index', { suppliers });
};

// Form thêm mới
exports.newForm = (req, res) => {
  res.render('suppliers/form', { supplier: null });
};

// Tạo mới
exports.create = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    const supplier = new Supplier({ name, address, phone });
    await supplier.save();
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

// Form chỉnh sửa
exports.editForm = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) return res.status(404).send('Supplier not found');
  res.render('suppliers/form', { supplier });
};

// Cập nhật
exports.update = async (req, res) => {
  try {
    await Supplier.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

// Xóa
exports.delete = async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
};
