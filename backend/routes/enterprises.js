const express = require('express');
const router = express.Router();
const { 
  getAllEnterprises, 
  getEnterpriseById, 
  createEnterprise, 
  updateEnterprise, 
  deleteEnterprise 
} = require('../controllers/enterpriseController');
const { authenticateToken, checkPermission } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Get all enterprises
router.get('/', checkPermission('enterprises', 'read'), getAllEnterprises);

// Get enterprise by ID
router.get('/:id', checkPermission('enterprises', 'read'), getEnterpriseById);

// Create enterprise
router.post('/', checkPermission('enterprises', 'create'), createEnterprise);

// Update enterprise
router.put('/:id', checkPermission('enterprises', 'update'), updateEnterprise);

// Delete enterprise
router.delete('/:id', checkPermission('enterprises', 'delete'), deleteEnterprise);

module.exports = router;
