const Portfolio = require('../models/Portfolio');
const upload = require('../middleware/upload');

// Public endpoints (no auth required)
exports.getAll = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const data = await Portfolio.find(query).sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching portfolio items', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) {
      return res.status(404).json({ msg: 'Portfolio item not found' });
    }
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ msg: 'Error fetching portfolio item', error: error.message });
  }
};

// Admin only endpoints (auth required)
exports.create = [upload.single('media'), async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const mediaUrl = `/uploads/${req.file.filename}`;
    const mediaType = req.file.mimetype.startsWith('image') ? 'image' : 'video';
    const portfolio = await Portfolio.create({ title, description, category, mediaUrl, mediaType });
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ msg: 'Error creating portfolio item', error: error.message });
  }
}];

exports.update = [upload.single('media'), async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const updateData = { title, description, category };
    
    if (req.file) {
      const mediaUrl = `/uploads/${req.file.filename}`;
      const mediaType = req.file.mimetype.startsWith('image') ? 'image' : 'video';
      updateData.mediaUrl = mediaUrl;
      updateData.mediaType = mediaType;
    }
    
    const portfolio = await Portfolio.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { new: true, runValidators: true }
    );
    
    if (!portfolio) {
      return res.status(404).json({ msg: 'Portfolio item not found' });
    }
    
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ msg: 'Error updating portfolio item', error: error.message });
  }
}];

exports.delete = async (req, res) => {
  try {
    const portfolio = await Portfolio.findByIdAndDelete(req.params.id);
    if (!portfolio) {
      return res.status(404).json({ msg: 'Portfolio item not found' });
    }
    res.json({ msg: 'Portfolio item deleted successfully' });
  } catch (error) {
    res.status(500).json({ msg: 'Error deleting portfolio item', error: error.message });
  }
};