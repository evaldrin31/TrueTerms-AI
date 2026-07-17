require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to database
connectDB();

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Authentication routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Incident routes
const incidentRoutes = require('./routes/incident');
app.use('/api/incidents', incidentRoutes);

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Make io accessible in routes via app
app.set('io', io);

io.on('connection', (socket) => {
  console.log('A client connected:', socket.id);
  // TODO: handle ambulance tracking rooms
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});
