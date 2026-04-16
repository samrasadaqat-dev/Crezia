const Review = require('../models/Review');

// Public endpoints (no auth required)
exports.getAll = async (req, res) => {
  try {
    const data = await Review.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching reviews', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ msg: 'Review not found' });
    }
    res.json(review);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching review', error: error.message });
  }
};

// Admin only endpoints (auth required)
exports.create = async (req, res) => {
  try {
    const review = await Review.create(req.body);
    res.json(review);
  } catch (error) {
    res.status(500).json({ msg: 'Error creating review', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!review) {
      return res.status(404).json({ msg: 'Review not found' });
    }
    
    res.json(review);
  } catch (error) {
    res.status(500).json({ msg: 'Error updating review', error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ msg: 'Review not found' });
    }
    res.json({ msg: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ msg: 'Error deleting review', error: error.message });
  }
};