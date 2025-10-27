const express = require('express');
const cors = require('cors');
const { sequelize, Role, Enterprise, User, Employee, Product, Permission } = require('./models');
require('dotenv').config({ path: './config.env' });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/roles', require('./routes/roles'));
app.use('/api/enterprises', require('./routes/enterprises'));
app.use('/api/employees', require('./routes/employees'));
app.use('/api/products', require('./routes/products'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'RBAC System API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

// Database connection and server start
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');
    
    // Sync database in correct order to handle foreign key constraints
    // Create parent tables first
    await Role.sync({ force: false });
    await Enterprise.sync({ force: false });
    await Permission.sync({ force: false });
    
    // Create child tables that depend on parent tables
    await User.sync({ force: false });
    await Employee.sync({ force: false });
    await Product.sync({ force: false });
    
    console.log('Database synchronized successfully.');
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
};

startServer();
