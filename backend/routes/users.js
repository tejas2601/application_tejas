const express = require('express');
const router = express.Router();
const { 
  getAllUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser 
} = require('../controllers/userController');
const { authenticateToken, checkPermission } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Get all users
router.get('/', checkPermission('users', 'read'), getAllUsers);

// Get user by ID
router.get('/:id', checkPermission('users', 'read'), getUserById);

// Create user
router.post('/', checkPermission('users', 'create'), createUser);

// Update user
router.put('/:id', checkPermission('users', 'update'), updateUser);

// Delete user
router.delete('/:id', checkPermission('users', 'delete'), deleteUser);

module.exports = router;
