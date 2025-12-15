require('dotenv').config(); // Load env variables first
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// --- Middleware ---
app.use(express.json());
app.use(cors());

// --- Connect to Database ---
connectDB();

// --- Routes ---
// We mount auth routes at /api so the full path is /api/register
app.use('/api', authRoutes);

// We mount task routes at /api/tasks
app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on Port ${PORT}`));