const Client = require('../models/Client');

// Public endpoints (no auth required)
exports.getAll = async (req, res) => {
  try {
    const data = await Client.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching clients', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ msg: 'Client not found' });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching client', error: error.message });
  }
};

// Admin only endpoints (auth required)
exports.create = async (req, res) => {
  try {
    const client = await Client.create(req.body);
    res.json(client);
  } catch (error) {
    res.status(500).json({ msg: 'Error creating client', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const client = await Client.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!client) {
      return res.status(404).json({ msg: 'Client not found' });
    }
    
    res.json(client);
  } catch (error) {
    res.status(500).json({ msg: 'Error updating client', error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);
    if (!client) {
      return res.status(404).json({ msg: 'Client not found' });
    }
    res.json({ msg: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ msg: 'Error deleting client', error: error.message });
  }
};