const jwt = require('jsonwebtoken');
const { User, Role, Permission } = require('../models');

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.id, {
      include: [
        {
          model: Role,
          as: 'role',
          include: [
            {
              model: Permission,
              as: 'permissions'
            }
          ]
        }
      ]
    });

    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'Invalid or inactive user' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

const checkPermission = (module, action) => {
  return async (req, res, next) => {
    try {
      const user = req.user;
      if (!user) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      // Admin has full access
      if (user.role.name === 'Admin') {
        return next();
      }

      const permission = user.role.permissions.find(p => p.module === module);
      
      if (!permission) {
        return res.status(403).json({ message: 'No permission for this module' });
      }

      let hasPermission = false;
      switch (action) {
        case 'create':
          hasPermission = permission.canCreate;
          break;
        case 'read':
          hasPermission = permission.canRead;
          break;
        case 'update':
          hasPermission = permission.canUpdate;
          break;
        case 'delete':
          hasPermission = permission.canDelete;
          break;
        default:
          hasPermission = false;
      }

      if (!hasPermission) {
        return res.status(403).json({ message: `No ${action} permission for ${module}` });
      }

      next();
    } catch (error) {
      return res.status(500).json({ message: 'Permission check failed' });
    }
  };
};

module.exports = {
  authenticateToken,
  checkPermission
};
