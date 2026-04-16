// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/auth');
// const { getAll, getById, create, update, delete: deleteItem } = require('../controllers/portfolioController');

// // Public routes (no auth required)
// router.get('/', getAll);
// router.get('/:id', getById);

// // Admin only routes (auth required)
// router.post('/', auth, create);
// router.put('/:id', auth, update);
// router.delete('/:id', auth, deleteItem);

// module.exports = router;

import express from "express";
const router = express.Router();
const auth = require('../middleware/auth');
const { getAll, getById, create, update, delete: deleteItem } = require('../controllers/portfolioController');

// Public routes (no auth required)
router.get('/', getAll);
router.get('/:id', getById);

// Admin only routes (auth required)
router.post('/', auth, create);
router.put('/:id', auth, update);
router.delete('/:id', auth, deleteItem);

export default router;