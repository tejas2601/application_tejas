import React, { useState, useEffect } from 'react';
import { rolesAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: []
  });

  const { hasPermission } = useAuth();

  const modules = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'users', label: 'Users' },
    { key: 'employees', label: 'Employees' },
    { key: 'products', label: 'Products' },
    { key: 'enterprises', label: 'Enterprises' },
    { key: 'roles', label: 'Roles' }
  ];

  const actions = [
    { key: 'create', label: 'Create' },
    { key: 'read', label: 'Read' },
    { key: 'update', label: 'Update' },
    { key: 'delete', label: 'Delete' }
  ];

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const response = await rolesAPI.getAll();
      setRoles(response.data.data);
    } catch (error) {
      console.error('Failed to fetch roles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingRole) {
        await rolesAPI.update(editingRole.id, formData);
      } else {
        await rolesAPI.create(formData);
      }
      
      setShowModal(false);
      setEditingRole(null);
      setFormData({
        name: '',
        description: '',
        permissions: []
      });
      fetchRoles();
    } catch (error) {
      console.error('Failed to save role:', error);
    }
  };

  const handleEdit = (role) => {
    setEditingRole(role);
    setFormData({
      name: role.name,
      description: role.description,
      permissions: role.permissions || []
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this role?')) {
      try {
        await rolesAPI.delete(id);
        fetchRoles();
      } catch (error) {
        console.error('Failed to delete role:', error);
      }
    }
  };

  const handlePermissionChange = (module, action, checked) => {
    const newPermissions = [...formData.permissions];
    const existingPermission = newPermissions.find(p => p.module === module);
    
    if (existingPermission) {
      existingPermission[`can${action.charAt(0).toUpperCase() + action.slice(1)}`] = checked;
    } else {
      newPermissions.push({
        module,
        canCreate: action === 'create' ? checked : false,
        canRead: action === 'read' ? checked : false,
        canUpdate: action === 'update' ? checked : false,
        canDelete: action === 'delete' ? checked : false
      });
    }
    
    setFormData({ ...formData, permissions: newPermissions });
  };

  const getPermissionValue = (module, action) => {
    const permission = formData.permissions.find(p => p.module === module);
    if (!permission) return false;
    return permission[`can${action.charAt(0).toUpperCase() + action.slice(1)}`];
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingRole(null);
    setFormData({
      name: '',
      description: '',
      permissions: []
    });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Roles Management</h2>
        {hasPermission('roles', 'create') && (
          <button 
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            Add New Role
          </button>
        )}
      </div>

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Permissions</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((role) => (
                  <tr key={role.id}>
                    <td>{role.name}</td>
                    <td>{role.description}</td>
                    <td>
                      {role.permissions?.map((permission, index) => (
                        <span key={index} className="badge bg-info me-1">
                          {permission.module}
                        </span>
                      ))}
                    </td>
                    <td>
                      {hasPermission('roles', 'update') && (
                        <button 
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => handleEdit(role)}
                        >
                          Edit
                        </button>
                      )}
                      {hasPermission('roles', 'delete') && (
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(role.id)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingRole ? 'Edit Role' : 'Add New Role'}
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={handleCloseModal}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Role Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Description</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <h6>Permissions</h6>
                  <div className="table-responsive">
                    <table className="table table-sm">
                      <thead>
                        <tr>
                          <th>Module</th>
                          {actions.map(action => (
                            <th key={action.key} className="text-center">{action.label}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {modules.map(module => (
                          <tr key={module.key}>
                            <td>{module.label}</td>
                            {actions.map(action => (
                              <td key={action.key} className="text-center">
                                <input
                                  type="checkbox"
                                  checked={getPermissionValue(module.key, action.key)}
                                  onChange={(e) => handlePermissionChange(module.key, action.key, e.target.checked)}
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingRole ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roles;
