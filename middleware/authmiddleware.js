
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const protect = async (req, res, next) => {
  try {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.secretKey);
      req.user = await User.findById(decoded.id).select('-password');
      return next();
    }
    return res.status(401).json({ message: 'Not authorized, no token' });
  } catch (error) {
    console.error('Auth error:', error.message);
    return res.status(401).json({ message: 'Not authorized' });
  }
};

module.exports = { protect };
