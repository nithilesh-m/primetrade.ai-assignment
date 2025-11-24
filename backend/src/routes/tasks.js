const express = require('express');
const { body } = require('express-validator');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const authenticate = require('../middleware/auth');
const validate = require('../middleware/validation');

const router = express.Router();

// Create/Update task validation rules
const taskValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('status').optional().isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status'),
  body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
];

router.get('/', authenticate, getTasks);
router.get('/:id', authenticate, getTask);
router.post('/', authenticate, taskValidation, validate, createTask);
router.put('/:id', authenticate, taskValidation, validate, updateTask);
router.delete('/:id', authenticate, deleteTask);

module.exports = router;

