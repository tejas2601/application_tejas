const express = require('express');
const router = express.Router();
const { 
  getAllRoles, 
  getRoleById, 
  createRole, 
  updateRole, 
  deleteRole 
} = require('../controllers/roleController');
const { authenticateToken, checkPermission } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Get all roles
router.get('/', checkPermission('roles', 'read'), getAllRoles);

// Get role by ID
router.get('/:id', checkPermission('roles', 'read'), getRoleById);

// Create role
router.post('/', checkPermission('roles', 'create'), createRole);

// Update role
router.put('/:id', checkPermission('roles', 'update'), updateRole);

// Delete role
router.delete('/:id', checkPermission('roles', 'delete'), deleteRole);

module.exports = router;
