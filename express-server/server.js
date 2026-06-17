require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { createServer } = require('http');

const socket = require('./sockets/socket');
const authRoutes = require('./routes/authRoutes');
const dynamicRoutes = require('./routes/dynamicRoutes');

const app = express();
const httpServer = createServer(app);

// Initialize Socket.IO
socket.init(httpServer);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/modules', dynamicRoutes);

// Basic health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', backend: 'express' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
    console.log(`Express server running on port ${PORT}`);
});
