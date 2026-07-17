// Vercel Serverless Function entry point for the Express backend API
// Exposes the API at /api/* (Vercel automatically prefixes with /api)

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./backend/src/config/db');

// Import routes from the backend source
const authRoutes = require('./backend/src/routes/auth');
const incidentRoutes = require('./backend/src/routes/incident');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (if MONGO_URI is set)
connectDB();

// Health endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// API routes – mounted without the /api prefix because Vercel already prefixes with /api
app.use('/auth', authRoutes);
app.use('/incidents', incidentRoutes);

module.exports = app;
