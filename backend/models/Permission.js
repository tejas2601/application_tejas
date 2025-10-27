const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Permission = sequelize.define('Permission', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  module: {
    type: DataTypes.ENUM('dashboard', 'users', 'employees', 'products', 'enterprises', 'roles'),
    allowNull: false
  },
  canCreate: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  canRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  canUpdate: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  canDelete: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  roleId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'roles',
      key: 'id'
    }
  }
}, {
  tableName: 'permissions',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['roleId', 'module']
    }
  ]
});

module.exports = Permission;
