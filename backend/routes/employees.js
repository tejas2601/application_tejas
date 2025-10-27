const express = require('express');
const router = express.Router();
const { 
  getAllEmployees, 
  getEmployeeById, 
  createEmployee, 
  updateEmployee, 
  deleteEmployee 
} = require('../controllers/employeeController');
const { authenticateToken, checkPermission } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Get all employees
router.get('/', checkPermission('employees', 'read'), getAllEmployees);

// Get employee by ID
router.get('/:id', checkPermission('employees', 'read'), getEmployeeById);

// Create employee
router.post('/', checkPermission('employees', 'create'), createEmployee);

// Update employee
router.put('/:id', checkPermission('employees', 'update'), updateEmployee);

// Delete employee
router.delete('/:id', checkPermission('employees', 'delete'), deleteEmployee);

module.exports = router;
