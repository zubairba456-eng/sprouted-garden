 // 1. Sab se pehle environment variables load honge
const dotenv = require('dotenv');
dotenv.config();

// 2. Uske baad baqi saari libraries aur files import hongi
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db.js');
const authRoutes = require('./routes/authRoutes.js');
const plantRoutes = require('./routes/plantRoutes.js');
const scheduleRoutes = require('./routes/scheduleRoutes.js');

// Database Connect
connectDB();

const app = express();

// Middlewares (Yeh lazmi routes se pehle hone chahiye)
app.use(cors());
app.use(express.json());

// Auth Routes
app.use('/api/auth', authRoutes);
app.use('/api/plants', plantRoutes);
app.use('/api/schedules', scheduleRoutes);

// Base Route
app.get('/', (req, res) => {
    res.send('Sprouted Garden Backend Server is Running!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});