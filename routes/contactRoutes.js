

// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/auth');
// const { get, update, submitContact } = require('../controllers/contactController');

// router.get('/', get);
// router.put('/', auth, update);

// // Public route - anyone can submit contact form
// router.post('/', submitContact);

// module.exports = router;



import express from "express";
const router = express.Router();
const auth = require('../middleware/auth');
const { get, update, submitContact } = require('../controllers/contactController');

router.get('/', get);
router.put('/', auth, update);

// Public route - anyone can submit contact form
router.post('/', submitContact);

export default router;