import React, { useState, useEffect } from 'react';
import { enterprisesAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Enterprises = () => {
  const [enterprises, setEnterprises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEnterprise, setEditingEnterprise] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    contactInfo: '',
    email: '',
    phone: '',
    isActive: true
  });

  const { hasPermission } = useAuth();

  useEffect(() => {
    fetchEnterprises();
  }, []);

  const fetchEnterprises = async () => {
    try {
      const response = await enterprisesAPI.getAll();
      setEnterprises(response.data.data);
    } catch (error) {
      console.error('Failed to fetch enterprises:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEnterprise) {
        await enterprisesAPI.update(editingEnterprise.id, formData);
      } else {
        await enterprisesAPI.create(formData);
      }
      
      setShowModal(false);
      setEditingEnterprise(null);
      setFormData({
        name: '',
        location: '',
        contactInfo: '',
        email: '',
        phone: '',
        isActive: true
      });
      fetchEnterprises();
    } catch (error) {
      console.error('Failed to save enterprise:', error);
    }
  };

  const handleEdit = (enterprise) => {
    setEditingEnterprise(enterprise);
    setFormData({
      name: enterprise.name,
      location: enterprise.location,
      contactInfo: enterprise.contactInfo,
      email: enterprise.email,
      phone: enterprise.phone,
      isActive: enterprise.isActive
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this enterprise?')) {
      try {
        await enterprisesAPI.delete(id);
        fetchEnterprises();
      } catch (error) {
        console.error('Failed to delete enterprise:', error);
      }
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingEnterprise(null);
    setFormData({
      name: '',
      location: '',
      contactInfo: '',
      email: '',
      phone: '',
      isActive: true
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
        <h2>Enterprises Management</h2>
        {hasPermission('enterprises', 'create') && (
          <button 
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            Add New Enterprise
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
                  <th>Location</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enterprises.map((enterprise) => (
                  <tr key={enterprise.id}>
                    <td>{enterprise.name}</td>
                    <td>{enterprise.location}</td>
                    <td>{enterprise.email}</td>
                    <td>{enterprise.phone}</td>
                    <td>
                      <span className={`badge ${enterprise.isActive ? 'bg-success' : 'bg-danger'}`}>
                        {enterprise.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      {hasPermission('enterprises', 'update') && (
                        <button 
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => handleEdit(enterprise)}
                        >
                          Edit
                        </button>
                      )}
                      {hasPermission('enterprises', 'delete') && (
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(enterprise.id)}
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
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingEnterprise ? 'Edit Enterprise' : 'Add New Enterprise'}
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={handleCloseModal}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Location</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Phone</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div className="col-12 mb-3">
                      <label className="form-label">Contact Info</label>
                      <textarea
                        className="form-control"
                        rows="3"
                        value={formData.contactInfo}
                        onChange={(e) => setFormData({...formData, contactInfo: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="isActive"
                          checked={formData.isActive}
                          onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                        />
                        <label className="form-check-label" htmlFor="isActive">
                          Active
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingEnterprise ? 'Update' : 'Create'}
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

export default Enterprises;
