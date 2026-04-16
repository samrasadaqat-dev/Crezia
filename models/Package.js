const mongoose = require('mongoose');
const PackageSchema = new mongoose.Schema({
  title: String,
  category: { type: String, enum: ['Social Media Packages','Logo Designing','Branding Packages','Reels Packages','Custom Packages'] },
  price: Number,
  features: [String],
  highlights: [String],
  isPopular: Boolean
}, { timestamps: true });
module.exports = mongoose.model('Package', PackageSchema);