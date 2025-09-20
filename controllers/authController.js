const crypto = require('crypto');
const User = require('../models/User');

exports.showRegister = (req, res) => res.render('register');

exports.register = async (req, res) => {
  try {
    const { username, password, email, phone } = req.body;
    const user = new User({ username, password, email, phone });
    await user.save();
    // auto-login
    req.session.user = { id: user._id, username: user.username };
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.render('register', { error: err.message });
  }
};

exports.showLogin = (req, res) => res.render('login');

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.render('login', { error: 'Invalid credentials' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.render('login', { error: 'Invalid credentials' });
    req.session.user = { id: user._id, username: user.username };
    const redirectTo = req.session.returnTo || '/';
    delete req.session.returnTo;
    res.redirect(redirectTo);
  } catch (err) {
    console.error(err);
    res.render('login', { error: 'Login error' });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(err => {
    res.clearCookie('connect.sid');
    res.redirect('/auth/login');
  });
};

// show forgot form
exports.showForgot = (req, res) => res.render('forgot');

// handle forgot
exports.forgot = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.render('forgot', { info: 'If that email exists, a reset token was generated (check console).' });

    const token = crypto.randomBytes(20).toString('hex');
    user.resetToken = token;
    user.resetExpires = Date.now() + 1000 * 60 * 60; // 1 hour
    await user.save();

    // NOTE: in real app send email. Here we print token to console for testing
    console.log(`Password reset token for ${email}: ${token}`);
    res.render('forgot', { info: 'Reset token generated. Check server console in dev.' });
  } catch (err) {
    console.error(err);
    res.render('forgot', { error: 'Error generating reset' });
  }
};

// show reset form by token (not required but useful)
exports.showReset = async (req, res) => {
  const token = req.params.token;
  const user = await User.findOne({ resetToken: token, resetExpires: { $gt: Date.now() }});
  if (!user) return res.send('Invalid or expired token');
  res.render('reset', { token });
};

exports.reset = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
    const user = await User.findOne({ resetToken: token, resetExpires: { $gt: Date.now() }});
    if (!user) return res.send('Invalid or expired token');
    user.password = password;
    user.resetToken = undefined;
    user.resetExpires = undefined;
    await user.save();
    res.redirect('/auth/login');
  } catch (err) {
    console.error(err);
    res.send('Error resetting password');
  }
};
