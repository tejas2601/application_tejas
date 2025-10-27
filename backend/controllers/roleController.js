const { Role, Permission } = require('../models');

const getAllRoles = async (req, res) => {
  try {
    const roles = await Role.findAll({
      include: [
        {
          model: Permission,
          as: 'permissions'
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: roles
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch roles', error: error.message });
  }
};

const getRoleById = async (req, res) => {
  try {
    const { id } = req.params;
    const role = await Role.findByPk(id, {
      include: [
        {
          model: Permission,
          as: 'permissions'
        }
      ]
    });

    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    res.json({
      success: true,
      data: role
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch role', error: error.message });
  }
};

const createRole = async (req, res) => {
  try {
    const { name, description, permissions } = req.body;

    const role = await Role.create({
      name,
      description
    });

    // Create permissions for the role
    if (permissions && permissions.length > 0) {
      for (const permission of permissions) {
        await Permission.create({
          module: permission.module,
          canCreate: permission.canCreate,
          canRead: permission.canRead,
          canUpdate: permission.canUpdate,
          canDelete: permission.canDelete,
          roleId: role.id
        });
      }
    }

    const newRole = await Role.findByPk(role.id, {
      include: [
        {
          model: Permission,
          as: 'permissions'
        }
      ]
    });

    res.status(201).json({
      success: true,
      data: newRole
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create role', error: error.message });
  }
};

const updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, permissions } = req.body;

    const role = await Role.findByPk(id);
    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    await role.update({
      name,
      description
    });

    // Update permissions
    if (permissions) {
      // Delete existing permissions
      await Permission.destroy({ where: { roleId: id } });

      // Create new permissions
      for (const permission of permissions) {
        await Permission.create({
          module: permission.module,
          canCreate: permission.canCreate,
          canRead: permission.canRead,
          canUpdate: permission.canUpdate,
          canDelete: permission.canDelete,
          roleId: id
        });
      }
    }

    const updatedRole = await Role.findByPk(id, {
      include: [
        {
          model: Permission,
          as: 'permissions'
        }
      ]
    });

    res.json({
      success: true,
      data: updatedRole
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update role', error: error.message });
  }
};

const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;

    const role = await Role.findByPk(id);
    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    await role.destroy();

    res.json({
      success: true,
      message: 'Role deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete role', error: error.message });
  }
};

module.exports = {
  getAllRoles,
  getRoleById,
  createRole,
  updateRole,
  deleteRole
};
