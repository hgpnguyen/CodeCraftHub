const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

// User login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign({ id: user._id, roles: user.roles }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, user: { id: user._id, username: user.username, email: user.email, roles: user.roles } });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
};

// User logout (optional, typically handled on the client side)
exports.logout = (req, res) => {
    res.json({ message: 'Logout successful' });
};