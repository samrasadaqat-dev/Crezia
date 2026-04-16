const Inquiry = require('../models/Inquiry');
exports.create = async (req, res) => {
  const inquiry = await Inquiry.create(req.body);
  res.json({ msg: 'Inquiry saved', inquiry });
};
exports.getAll = async (req, res) => res.json(await Inquiry.find().sort({ createdAt: -1 }));