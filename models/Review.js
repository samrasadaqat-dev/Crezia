// const mongoose = require('mongoose');
// const ReviewSchema = new mongoose.Schema({
//   name: String,
//   text: String,
//   rating: Number,
//   photo: String
// }, { timestamps: true });
// module.exports = mongoose.model('Review', ReviewSchema);
const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  name: String,
  company: String,           // ← New field for organization name
  text: String,
  rating: Number,
  photo: String
}, { timestamps: true });

module.exports = mongoose.model('Review', ReviewSchema);