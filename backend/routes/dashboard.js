const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/dashboardController');
const { authenticateToken, checkPermission } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Get dashboard stats
router.get('/stats', checkPermission('dashboard', 'read'), getDashboardStats);

module.exports = router;
