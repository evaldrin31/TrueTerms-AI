// Vercel Serverless Function entry point for the Express backend API
// This file exports the Express app, allowing Vercel to handle HTTP requests.

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('../src/config/db');

// Import route handlers
const authRoutes = require('../src/routes/auth');
const incidentRoutes = require('../src/routes/incident');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (if MONGO_URI is provided; otherwise runs in memory)
connectDB();

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// API routes – Vercel will map /api/* to this function, so we mount without a prefix.
app.use('/auth', authRoutes);
app.use('/incidents', incidentRoutes);

module.exports = app;
