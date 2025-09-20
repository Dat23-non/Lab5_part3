// checks req.session.user exists
module.exports = function isAuthenticated(req, res, next) {
  if (req.session && req.session.user) return next();
  // preserve requested url for redirect after login
  req.session.returnTo = req.originalUrl;
  res.redirect('/auth/login');
};
