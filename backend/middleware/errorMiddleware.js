const errorHandler = (err, req, res, next) => {
  res.status(500).json({ msg: 'Server error' });
};

module.exports = errorHandler;