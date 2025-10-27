const { Employee, Enterprise } = require('../models');

const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll({
      include: [
        {
          model: Enterprise,
          as: 'enterprise',
          attributes: ['id', 'name']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: employees
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch employees', error: error.message });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByPk(id, {
      include: [
        {
          model: Enterprise,
          as: 'enterprise'
        }
      ]
    });

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({
      success: true,
      data: employee
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch employee', error: error.message });
  }
};

const createEmployee = async (req, res) => {
  try {
    const { name, department, role, salary, status, email, phone, hireDate, enterpriseId } = req.body;

    const employee = await Employee.create({
      name,
      department,
      role,
      salary,
      status,
      email,
      phone,
      hireDate,
      enterpriseId
    });

    const newEmployee = await Employee.findByPk(employee.id, {
      include: [
        {
          model: Enterprise,
          as: 'enterprise'
        }
      ]
    });

    res.status(201).json({
      success: true,
      data: newEmployee
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create employee', error: error.message });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, department, role, salary, status, email, phone, hireDate, enterpriseId } = req.body;

    const employee = await Employee.findByPk(id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    await employee.update({
      name,
      department,
      role,
      salary,
      status,
      email,
      phone,
      hireDate,
      enterpriseId
    });

    const updatedEmployee = await Employee.findByPk(id, {
      include: [
        {
          model: Enterprise,
          as: 'enterprise'
        }
      ]
    });

    res.json({
      success: true,
      data: updatedEmployee
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update employee', error: error.message });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByPk(id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    await employee.destroy();

    res.json({
      success: true,
      message: 'Employee deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete employee', error: error.message });
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
