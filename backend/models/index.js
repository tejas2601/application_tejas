const sequelize = require('../config/database');
const User = require('./User');
const Role = require('./Role');
const Enterprise = require('./Enterprise');
const Employee = require('./Employee');
const Product = require('./Product');
const Permission = require('./Permission');

// Define associations
User.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });
Role.hasMany(User, { foreignKey: 'roleId', as: 'users' });

User.belongsTo(Enterprise, { foreignKey: 'enterpriseId', as: 'enterprise' });
Enterprise.hasMany(User, { foreignKey: 'enterpriseId', as: 'users' });

Enterprise.hasMany(Employee, { foreignKey: 'enterpriseId', as: 'employees' });
Employee.belongsTo(Enterprise, { foreignKey: 'enterpriseId', as: 'enterprise' });

Enterprise.hasMany(Product, { foreignKey: 'enterpriseId', as: 'products' });
Product.belongsTo(Enterprise, { foreignKey: 'enterpriseId', as: 'enterprise' });

Role.hasMany(Permission, { foreignKey: 'roleId', as: 'permissions' });
Permission.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });

module.exports = {
  sequelize,
  User,
  Role,
  Enterprise,
  Employee,
  Product,
  Permission
};
