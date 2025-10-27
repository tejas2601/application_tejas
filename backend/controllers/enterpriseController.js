const { Enterprise, User, Employee, Product } = require('../models');

const getAllEnterprises = async (req, res) => {
  try {
    const enterprises = await Enterprise.findAll({
      include: [
        {
          model: User,
          as: 'users',
          attributes: ['id', 'username', 'firstName', 'lastName', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: enterprises
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch enterprises', error: error.message });
  }
};

const getEnterpriseById = async (req, res) => {
  try {
    const { id } = req.params;
    const enterprise = await Enterprise.findByPk(id, {
      include: [
        {
          model: User,
          as: 'users',
          attributes: ['id', 'username', 'firstName', 'lastName', 'email']
        },
        {
          model: Employee,
          as: 'employees'
        },
        {
          model: Product,
          as: 'products'
        }
      ]
    });

    if (!enterprise) {
      return res.status(404).json({ message: 'Enterprise not found' });
    }

    res.json({
      success: true,
      data: enterprise
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch enterprise', error: error.message });
  }
};

const createEnterprise = async (req, res) => {
  try {
    const { name, location, contactInfo, email, phone } = req.body;

    const enterprise = await Enterprise.create({
      name,
      location,
      contactInfo,
      email,
      phone
    });

    res.status(201).json({
      success: true,
      data: enterprise
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create enterprise', error: error.message });
  }
};

const updateEnterprise = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, contactInfo, email, phone, isActive } = req.body;

    const enterprise = await Enterprise.findByPk(id);
    if (!enterprise) {
      return res.status(404).json({ message: 'Enterprise not found' });
    }

    await enterprise.update({
      name,
      location,
      contactInfo,
      email,
      phone,
      isActive
    });

    res.json({
      success: true,
      data: enterprise
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update enterprise', error: error.message });
  }
};

const deleteEnterprise = async (req, res) => {
  try {
    const { id } = req.params;

    const enterprise = await Enterprise.findByPk(id);
    if (!enterprise) {
      return res.status(404).json({ message: 'Enterprise not found' });
    }

    await enterprise.destroy();

    res.json({
      success: true,
      message: 'Enterprise deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete enterprise', error: error.message });
  }
};

module.exports = {
  getAllEnterprises,
  getEnterpriseById,
  createEnterprise,
  updateEnterprise,
  deleteEnterprise
};
