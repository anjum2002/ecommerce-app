const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: String,
  images: [String],
  stock: { type: Number, default: 0 },

  ratings: {
    rate: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  }
});

module.exports = mongoose.model('Product', productSchema);
