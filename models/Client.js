const mongoose = require('mongoose');
const ClientSchema = new mongoose.Schema({
  name: String,
  logoUrl: String,
  link: String
}, { timestamps: true });
module.exports = mongoose.model('Client', ClientSchema);