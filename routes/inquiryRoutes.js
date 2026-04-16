// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/auth');
// const { create, getAll } = require('../controllers/inquiryController');

// // Public - visitors can submit inquiry + payment
// router.post('/', create);

// // Admin only - view all inquiries
// router.get('/', auth, getAll);

// module.exports = router;

import express from "express";
const router = express.Router();
const auth = require('../middleware/auth');
const { create, getAll } = require('../controllers/inquiryController');

// Public - visitors can submit inquiry + payment
router.post('/', create);

// Admin only - view all inquiries
router.get('/', auth, getAll);

export default router;