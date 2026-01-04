const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const { validateUserCreation, handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();

// User routes
router.post('/', validateUserCreation, handleValidationErrors, userController.createUser);
router.get('/:id', authMiddleware, userController.getUserById);
router.put('/:id', authMiddleware, validateUserCreation, handleValidationErrors, userController.updateUser);
router.delete('/:id', authMiddleware, userController.deleteUser);

module.exports = router;