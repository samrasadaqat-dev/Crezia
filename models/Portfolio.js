const mongoose = require('mongoose');
const PortfolioSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: { type: String, enum: ['Social Media Posts','Ads Creatives','Logo Design','Branding','Reels'] },
  mediaUrl: String,
  mediaType: { type: String, enum: ['image','video'] }
}, { timestamps: true });
module.exports = mongoose.model('Portfolio', PortfolioSchema);