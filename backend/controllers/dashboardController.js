const { User, Role, Enterprise, Employee, Product } = require('../models');
const { Op } = require('sequelize');

const getDashboardStats = async (req, res) => {
  try {
    const user = req.user;
    
    // Get basic counts
    const totalUsers = await User.count();
    const totalEnterprises = await Enterprise.count();
    const totalEmployees = await Employee.count();
    const totalProducts = await Product.count();

    // Get active counts
    const activeUsers = await User.count({ where: { isActive: true } });
    const activeEnterprises = await Enterprise.count({ where: { isActive: true } });
    const activeEmployees = await Employee.count({ where: { status: 'active' } });
    const activeProducts = await Product.count({ where: { status: 'active' } });

    // Get role distribution
    const roleStats = await Role.findAll({
      include: [
        {
          model: User,
          as: 'users',
          attributes: []
        }
      ],
      attributes: [
        'id',
        'name',
        [User.sequelize.fn('COUNT', User.sequelize.col('users.id')), 'userCount']
      ],
      group: ['Role.id', 'Role.name']
    });

    // Get enterprise distribution
    const enterpriseStats = await Enterprise.findAll({
      include: [
        {
          model: Employee,
          as: 'employees',
          attributes: []
        }
      ],
      attributes: [
        'id',
        'name',
        [Employee.sequelize.fn('COUNT', Employee.sequelize.col('employees.id')), 'employeeCount']
      ],
      group: ['Enterprise.id', 'Enterprise.name'],
      limit: 10
    });

    // Get recent activities (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentUsers = await User.count({
      where: {
        createdAt: {
          [Op.gte]: sevenDaysAgo
        }
      }
    });

    const recentEmployees = await Employee.count({
      where: {
        createdAt: {
          [Op.gte]: sevenDaysAgo
        }
      }
    });

    const recentProducts = await Product.count({
      where: {
        createdAt: {
          [Op.gte]: sevenDaysAgo
        }
      }
    });

    res.json({
      success: true,
      data: {
        overview: {
          totalUsers,
          totalEnterprises,
          totalEmployees,
          totalProducts,
          activeUsers,
          activeEnterprises,
          activeEmployees,
          activeProducts
        },
        roleStats,
        enterpriseStats,
        recentActivity: {
          recentUsers,
          recentEmployees,
          recentProducts
        }
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard stats', error: error.message });
  }
};

module.exports = {
  getDashboardStats
};
