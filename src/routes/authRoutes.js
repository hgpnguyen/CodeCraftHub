const express = require('express');
const authController = require('../controllers/authController');
const { validateLogin, handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();

// Auth routes
router.post('/login', validateLogin, handleValidationErrors, authController.login);
router.post('/logout', authController.logout); // Optional

module.exports = router;