const express = require('express');
const { body } = require('express-validator');
const { getCurrentUser, updateUser } = require('../controllers/userController');
const authenticate = require('../middleware/auth');
const validate = require('../middleware/validation');

const router = express.Router();

// Update user validation rules
const updateUserValidation = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
];

router.get('/me', authenticate, getCurrentUser);
router.put('/me', authenticate, updateUserValidation, validate, updateUser);

module.exports = router;

