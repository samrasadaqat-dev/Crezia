// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const Admin = require('../models/Admin');

// // Create default admin on first run
// const createDefaultAdmin = async () => {
//   const existing = await Admin.findOne({ email: 'admin@crezia.com' });
//   if (!existing) {
//     await Admin.create({
//       email: 'admin@crezia.com',
//       password: 'admin123'   // This will be hashed automatically
//     });
//     console.log('✅ Default admin created: admin@crezia.com / admin123');
//   }
// };

// exports.login = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const admin = await Admin.findOne({ email });
//     if (!admin) return res.status(401).json({ msg: 'Invalid credentials' });

//     const isMatch = await bcrypt.compare(password, admin.password);
//     if (!isMatch) return res.status(401).json({ msg: 'Invalid credentials' });

//     const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

//     res.cookie('token', token, { 
//       httpOnly: true, 
//       sameSite: 'strict',
//       secure: process.env.NODE_ENV === 'production'
//     });

//     res.json({ msg: 'Login successful' });
//   } catch (err) {
//     res.status(500).json({ msg: 'Server error' });
//   }
// };

// exports.logout = (req, res) => {
//   res.clearCookie('token');
//   res.json({ msg: 'Logged out' });
// };

// // Run default admin creation when server starts
// createDefaultAdmin();

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

// Updated Default Admin Credentials
const DEFAULT_EMAIL = 'Crezia111@gmail.com';
const DEFAULT_PASSWORD = 'admin123';

const createDefaultAdmin = async () => {
  const existing = await Admin.findOne({ email: DEFAULT_EMAIL });
  
  if (!existing) {
    await Admin.create({ 
      email: DEFAULT_EMAIL, 
      password: DEFAULT_PASSWORD 
    });
    console.log(`✅ Default admin created → ${DEFAULT_EMAIL} / ${DEFAULT_PASSWORD}`);
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(401).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, { httpOnly: true, sameSite: 'strict' });

    res.json({ msg: 'Login successful' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.logout = (req, res) => {
  res.clearCookie('token');
  res.json({ msg: 'Logged out' });
};

exports.me = async (req, res) => {
  try {
    const admin = await Admin.findById(req.user.id).select('-password');
    res.json(admin);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

createDefaultAdmin();