

// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/auth');
// const { login, logout, me } = require('../controllers/authController');

// router.post('/login', login);
// router.post('/logout', logout);
// router.get('/me', auth, me);           // ← New route

// module.exports = router;



import express from "express";
const router = express.Router();
const auth = require('../middleware/auth');
const { login, logout, me } = require('../controllers/authController');

router.post('/login', login);
router.post('/logout', logout);
router.get('/me', auth, me);           // ← New route

export default router;