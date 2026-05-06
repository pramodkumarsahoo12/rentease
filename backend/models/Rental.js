const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  productName: { type: String, required: true },
  monthlyRent: { type: Number, required: true },
  securityDeposit: { type: Number, required: true },
  tenure: { type: Number, required: true },
  deliveryAddress: { type: String, required: true },
  deliveryDate: { type: String, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Active', 'Returned', 'Cancelled'],
    default: 'Pending'
  },
  maintenanceRequests: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Rental', rentalSchema);