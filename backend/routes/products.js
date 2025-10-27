const express = require('express');
const router = express.Router();
const { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} = require('../controllers/productController');
const { authenticateToken, checkPermission } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Get all products
router.get('/', checkPermission('products', 'read'), getAllProducts);

// Get product by ID
router.get('/:id', checkPermission('products', 'read'), getProductById);

// Create product
router.post('/', checkPermission('products', 'create'), createProduct);

// Update product
router.put('/:id', checkPermission('products', 'update'), updateProduct);

// Delete product
router.delete('/:id', checkPermission('products', 'delete'), deleteProduct);

module.exports = router;
