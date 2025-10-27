import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout, hasPermission } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Role-based color themes
  const getRoleTheme = () => {
    switch (user?.role?.name) {
      case 'Admin':
        return {
          sidebar: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
          header: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          accent: '#667eea',
          text: 'white'
        };
      case 'Manager':
        return {
          sidebar: 'linear-gradient(180deg, #ff9a9e 0%, #fecfef 100%)',
          header: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
          accent: '#ff9a9e',
          text: 'white'
        };
      case 'User':
        return {
          sidebar: 'linear-gradient(180deg, #84fab0 0%, #8fd3f4 100%)',
          header: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
          accent: '#84fab0',
          text: 'white'
        };
      default:
        return {
          sidebar: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
          header: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          accent: '#667eea',
          text: 'white'
        };
    }
  };

  const theme = getRoleTheme();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊', permission: 'dashboard' },
    { path: '/users', label: 'Users', icon: '👥', permission: 'users' },
    { path: '/roles', label: 'Roles', icon: '🔐', permission: 'roles' },
    { path: '/enterprises', label: 'Enterprises', icon: '🏢', permission: 'enterprises' },
    { path: '/employees', label: 'Employees', icon: '👷', permission: 'employees' },
    { path: '/products', label: 'Products', icon: '📦', permission: 'products' }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    hasPermission(item.permission, 'read')
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="d-flex" style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`} 
           style={{ 
             width: sidebarOpen ? '280px' : '70px', 
             transition: 'all 0.3s ease',
             position: 'fixed',
             height: '100vh',
             zIndex: 1000,
             background: theme.sidebar,
             boxShadow: '2px 0 10px rgba(0,0,0,0.1)'
           }}>
        
        {/* Logo/Brand */}
        <div className="sidebar-header p-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="d-flex align-items-center">
            <button 
              className="btn btn-link text-white p-0 me-3"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ fontSize: '1.5rem', border: 'none' }}
            >
              <i className="fas fa-bars"></i>
            </button>
            {sidebarOpen && (
              <div>
                <h5 className="mb-0 text-white">
                  <i className="fas fa-shield-alt me-2"></i>
                  RBAC System
                </h5>
                <small className="text-white-50">Role-Based Access Control</small>
              </div>
            )}
          </div>
        </div>
        
        {/* User Info */}
        <div className="sidebar-user p-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="d-flex align-items-center">
            <div className="user-avatar me-3" style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem'
            }}>
              {user?.role?.name === 'Admin' && <i className="fas fa-crown text-warning"></i>}
              {user?.role?.name === 'Manager' && <i className="fas fa-user-tie text-info"></i>}
              {user?.role?.name === 'User' && <i className="fas fa-user text-success"></i>}
            </div>
            {sidebarOpen && (
              <div>
                <div className="text-white fw-bold">{user?.firstName} {user?.lastName}</div>
                <small className="text-white-50">{user?.role?.name}</small>
              </div>
            )}
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="sidebar-nav flex-grow-1 p-3">
          {filteredMenuItems.map((item) => (
            <div key={item.path} className="nav-item mb-2">
              <button
                className={`nav-link w-100 text-start p-3 rounded-3 ${
                  location.pathname === item.path ? 'active' : ''
                }`}
                onClick={() => navigate(item.path)}
                style={{ 
                  border: 'none',
                  background: location.pathname === item.path ? 'rgba(255,255,255,0.2)' : 'transparent',
                  color: 'white',
                  transition: 'all 0.3s ease',
                  fontSize: '1rem'
                }}
                onMouseEnter={(e) => {
                  if (location.pathname !== item.path) {
                    e.target.style.background = 'rgba(255,255,255,0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (location.pathname !== item.path) {
                    e.target.style.background = 'transparent';
                  }
                }}
              >
                <span className="me-3" style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                {sidebarOpen && (
                  <span className="fw-medium">{item.label}</span>
                )}
              </button>
            </div>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="sidebar-footer p-3">
          <button 
            className="btn btn-outline-light w-100 p-3 rounded-3"
            onClick={handleLogout}
            style={{ border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <i className="fas fa-sign-out-alt me-2"></i>
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1" style={{ 
        marginLeft: sidebarOpen ? '280px' : '70px', 
        transition: 'margin-left 0.3s ease' 
      }}>
        {/* Header */}
        <header className="main-header" style={{ 
          background: theme.header,
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          padding: '1rem 2rem',
          color: theme.text
        }}>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 className="mb-1 fw-bold">
                <i className="fas fa-tachometer-alt me-2"></i>
                Role-Based Access Control System
              </h4>
              <p className="mb-0 opacity-75">
                Welcome back, <strong>{user?.firstName} {user?.lastName}</strong>
              </p>
            </div>
            <div className="d-flex align-items-center">
              <div className="user-info me-4 text-end">
                <div className="fw-bold">{user?.role?.name}</div>
                <small className="opacity-75">{user?.enterprise?.name}</small>
              </div>
              <div className="role-badge" style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
              }}>
                {user?.role?.name === 'Admin' && <i className="fas fa-crown text-warning"></i>}
                {user?.role?.name === 'Manager' && <i className="fas fa-user-tie text-info"></i>}
                {user?.role?.name === 'User' && <i className="fas fa-user text-success"></i>}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="main-content" style={{ 
          padding: '2rem',
          background: '#f8f9fa',
          minHeight: 'calc(100vh - 80px)'
        }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
