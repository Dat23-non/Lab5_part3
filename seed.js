// seedSuppliersAndProducts.js
require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');
const User = require('./models/User');

(async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crud_app');

    // Xóa dữ liệu cũ
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});

    // Thêm suppliers
    const suppliers = await Supplier.insertMany([
      { name: 'Công ty A', address: 'HCMC', phone: '0909000001' },
      { name: 'Công ty B', address: 'HN', phone: '0909000002' }
    ]);

    // Thêm user mẫu
    await User.create({
      username: 'admin',
      password: 'admin123',
      email: 'admin@example.com',
      phone: '0909000000'
    });

    // Thêm products mẫu
    const products = await Product.insertMany([
      { name: 'Sản phẩm 1', price: 100000, quantity: 50, supplierId: suppliers[0]._id },
      { name: 'Sản phẩm 2', price: 150000, quantity: 30, supplierId: suppliers[0]._id },
      { name: 'Sản phẩm 3', price: 200000, quantity: 20, supplierId: suppliers[1]._id },
      { name: 'Sản phẩm 4', price: 250000, quantity: 10, supplierId: suppliers[1]._id }
    ]);

    console.log(`Seeded ${suppliers.length} suppliers`);
    console.log(`Seeded ${products.length} products`);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
