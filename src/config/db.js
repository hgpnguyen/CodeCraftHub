const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1); // Exit process with failure
    }
};

module.exports = connectDB;

src/config/env.js

const dotenv = require('dotenv');

dotenv.config();

module.exports = {
    PORT: process.env.PORT || 5000,
    JWT_SECRET: process.env.JWT_SECRET,
    MONGO_URI: process.env.MONGO_URI,
};

src/config/server.js

const express = require('express');
const connectDB = require('./db');
const userRoutes = require('../routes/userRoutes');
const authRoutes = require('../routes/authRoutes');

const app = express();
connectDB();

app.use(express.json()); // Parse JSON bodies
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

module.exports = app;