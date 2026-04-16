// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const cookieParser = require('cookie-parser');
// const path = require('path');

// dotenv.config();

// const app = express();

// // ✅ FIXED CORS - Allows any localhost port (5173, 5174, 5175, etc.)
// app.use(cors({
//   origin: function (origin, callback) {
//     if (!origin || origin.startsWith("http://localhost:")) {
//       callback(null, true);
//     } else {
//       callback(new Error("Not allowed by CORS"));
//     }
//   },
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"]
// }));

// app.use(express.json());
// app.use(cookieParser());
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // MongoDB
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log('✅ MongoDB Connected (CREZIA database)'))
//   .catch(err => console.error('MongoDB Error:', err));

// // Routes
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/portfolio', require('./routes/portfolioRoutes'));
// app.use('/api/packages', require('./routes/packageRoutes'));
// app.use('/api/reviews', require('./routes/reviewRoutes'));
// app.use('/api/clients', require('./routes/clientRoutes'));
// app.use('/api/contact', require('./routes/contactRoutes'));
// app.use('/api/inquiries', require('./routes/inquiryRoutes'));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ CORS (allow your live domain)
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://crezia.design"
  ],
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB (connect once)
if (!mongoose.connection.readyState) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.error("MongoDB Error:", err));
}

// Routes
import authRoutes from "./routes/authRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import packageRoutes from "./routes/packageRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";

app.use("/api/auth", authRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/inquiries", inquiryRoutes);

// ❌ REMOVE app.listen()
// ✅ EXPORT instead
export default app;