const Order = require('../models/Order');

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).populate('products.product');
    res.json(orders);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.createOrder = async (req, res) => {
  const { products, totalPrice, paymentStatus, deliveryStatus } = req.body;
  try {
    const order = new Order({
      userId: req.user.id,
      products,
      totalPrice,
      paymentStatus,
      deliveryStatus
    });
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).send('Server error');
  }
};
