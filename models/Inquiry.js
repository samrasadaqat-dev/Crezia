const mongoose = require('mongoose');
const InquirySchema = new mongoose.Schema({
  packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Package' },
  packageTitle: String,
  formData: Object,
  paymentStatus: { type: String, default: 'pending' },
  paymentAmount: Number
}, { timestamps: true });
module.exports = mongoose.model('Inquiry', InquirySchema);