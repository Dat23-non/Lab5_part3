require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const session = require('express-session');
const MongoStore = require('connect-mongo'); // optional but recommended
const cookieParser = require('cookie-parser');

const indexRoutes = require('./routes/index');
const authRoutes = require('./routes/auth');
const supplierRoutes = require('./routes/suppliers');
const productRoutes = require('./routes/products');

const app = express();

// --- DB connect ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crud_app';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error', err));

// --- view engine & static ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());

// --- session (stored in MongoDB) ---
app.use(session({
  secret: process.env.SESSION_SECRET || 'keyboard_cat_123',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// --- expose session user to views ---
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

// --- routes ---
app.use('/', indexRoutes);
app.use('/auth', authRoutes);
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// 404
app.use((req, res) => {
  res.status(404).render('404', { message: 'Page not found' });
});

// error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('500', { error: err });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running: http://localhost:${PORT}`));
