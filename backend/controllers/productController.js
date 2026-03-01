const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.createProduct = async (req, res) => {
  const { title, description, price, category, image, images, stock, ratings } = req.body;
  try {
    const product = new Product({ title, description, price, category, image, images, stock, ratings });

    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).send('Server error');
  }
};
