const User = require('../models/User');

const admin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    if (!user.isAdmin) {
      return res.status(403).json({ msg: 'Not authorized as admin' });
    }
    next();
  } catch (err) {
    res.status(500).send('Server error');
  }
};

module.exports = { admin };