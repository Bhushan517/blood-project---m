const jwt = require('jsonwebtoken');
const { failure } = require('../config/response');

function auth(required = true) {
  return (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) {
      if (required) return res.status(401).json(failure('Authentication token missing'));
      req.user = null; return next();
    }
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload;
      next();
    } catch (err) {
      return res.status(401).json(failure('Invalid or expired token'));
    }
  };
}

function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json(failure('Unauthorized'));
    if (!roles.includes(req.user.role)) return res.status(403).json(failure('Forbidden'));
    next();
  };
}

module.exports = { auth, allowRoles };


