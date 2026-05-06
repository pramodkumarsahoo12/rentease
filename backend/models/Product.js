const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['Furniture', 'Appliances'],
    required: true
  },
  subCategory: { type: String, required: true },
  description: { type: String, required: true },
  monthlyRent: { type: Number, required: true },
  securityDeposit: { type: Number, required: true },
  tenureOptions: [{ type: Number }],
  image: { type: String, default: '' },
  available: { type: Boolean, default: true },
  rating: { type: Number, default: 4.0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);