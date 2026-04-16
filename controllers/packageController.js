const Package = require('../models/Package');

// Public endpoints (no auth required)
exports.getAll = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const data = await Package.find(query).sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching packages', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const package = await Package.findById(req.params.id);
    if (!package) {
      return res.status(404).json({ msg: 'Package not found' });
    }
    res.json(package);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching package', error: error.message });
  }
};

// Admin only endpoints (auth required)
exports.create = async (req, res) => {
  try {
    const package = await Package.create(req.body);
    res.json(package);
  } catch (error) {
    res.status(500).json({ msg: 'Error creating package', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const package = await Package.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!package) {
      return res.status(404).json({ msg: 'Package not found' });
    }
    
    res.json(package);
  } catch (error) {
    res.status(500).json({ msg: 'Error updating package', error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const package = await Package.findByIdAndDelete(req.params.id);
    if (!package) {
      return res.status(404).json({ msg: 'Package not found' });
    }
    res.json({ msg: 'Package deleted successfully' });
  } catch (error) {
    res.status(500).json({ msg: 'Error deleting package', error: error.message });
  }
};