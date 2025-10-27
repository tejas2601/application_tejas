import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [animatedStats, setAnimatedStats] = useState({});
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardStats();
    
    // Update time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  useEffect(() => {
    if (stats) {
      // Animate stats counting up
      Object.keys(stats.overview).forEach(key => {
        const targetValue = stats.overview[key];
        animateValue(key, 0, targetValue, 2000);
      });
    }
  }, [stats]);

  const animateValue = (key, start, end, duration) => {
    const startTime = performance.now();
    const updateValue = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(start + (end - start) * progress);
      
      setAnimatedStats(prev => ({ ...prev, [key]: current }));
      
      if (progress < 1) {
        requestAnimationFrame(updateValue);
      }
    };
    requestAnimationFrame(updateValue);
  };

  const fetchDashboardStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  // Role-based color themes
  const getRoleTheme = () => {
    switch (user?.role?.name) {
      case 'Admin':
        return {
          primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          accent: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          success: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          warning: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          info: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
        };
      case 'Manager':
        return {
          primary: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
          secondary: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
          accent: 'linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)',
          success: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
          warning: 'linear-gradient(135deg, #ff8a80 0%, #ffb74d 100%)',
          info: 'linear-gradient(135deg, #e1bee7 0%, #f8bbd9 100%)'
        };
      case 'User':
        return {
          primary: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
          secondary: 'linear-gradient(135deg, #a8caba 0%, #5d4e75 100%)',
          accent: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
          success: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
          warning: 'linear-gradient(135deg, #fdbb2d 0%, #22c1c3 100%)',
          info: 'linear-gradient(135deg, #ff9a8b 0%, #a8e6cf 100%)'
        };
      default:
        return {
          primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          accent: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          success: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
          warning: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          info: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
        };
    }
  };

  const theme = getRoleTheme();
  
  const getRoleFeatures = () => {
    switch (user?.role?.name) {
      case 'Admin':
        return {
          title: 'System Administrator',
          subtitle: 'Full system control and management',
          features: ['User Management', 'Role Configuration', 'System Analytics', 'Security Controls'],
          icon: 'fas fa-crown',
          color: '#667eea'
        };
      case 'Manager':
        return {
          title: 'Team Manager',
          subtitle: 'Team oversight and resource management',
          features: ['Team Management', 'Resource Planning', 'Performance Analytics', 'Project Oversight'],
          icon: 'fas fa-user-tie',
          color: '#ff9a9e'
        };
      case 'User':
        return {
          title: 'System User',
          subtitle: 'Access to assigned modules and features',
          features: ['View Data', 'Generate Reports', 'Update Profile', 'Access Resources'],
          icon: 'fas fa-user',
          color: '#84fab0'
        };
      default:
        return {
          title: 'System User',
          subtitle: 'Welcome to RBAC System',
          features: ['Dashboard Access', 'View Information', 'System Navigation'],
          icon: 'fas fa-user',
          color: '#667eea'
        };
    }
  };

  const roleFeatures = getRoleFeatures();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="alert alert-danger" role="alert">
        <i className="fas fa-exclamation-triangle me-2"></i>
        Failed to load dashboard data
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Welcome Header */}
      <div className="welcome-header mb-4" style={{ 
        background: theme.primary, 
        borderRadius: '20px', 
        padding: '2.5rem', 
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '200px',
          height: '200px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-30%',
          left: '-10%',
          width: '150px',
          height: '150px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite reverse'
        }}></div>
        
        <div className="row align-items-center" style={{ position: 'relative', zIndex: 2 }}>
          <div className="col-md-8">
            <div className="d-flex align-items-center mb-3">
              <div style={{
                width: '60px',
                height: '60px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '1rem',
                fontSize: '1.5rem'
              }}>
                <i className={roleFeatures.icon}></i>
              </div>
              <div>
                <h1 className="display-6 mb-1 fw-bold">
                  Welcome, {user?.firstName}!
                </h1>
                <p className="lead mb-0 opacity-90">
                  {roleFeatures.title} • {roleFeatures.subtitle}
                </p>
              </div>
            </div>
            
            {/* Role Features */}
            <div className="d-flex flex-wrap gap-2">
              {roleFeatures.features.map((feature, index) => (
                <span key={index} className="badge bg-light text-dark px-3 py-2" style={{
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}>
                  <i className="fas fa-check-circle me-1"></i>
                  {feature}
                </span>
              ))}
            </div>
          </div>
          
          <div className="col-md-4 text-end">
            <div className="text-center">
              <div className="role-icon mb-2" style={{ 
                fontSize: '4rem', 
                opacity: 0.9,
                animation: 'pulse 2s ease-in-out infinite'
              }}>
                <i className={roleFeatures.icon}></i>
              </div>
              <div className="text-center">
                <div className="fw-bold fs-5">{user?.role?.name}</div>
                <small className="opacity-75">
                  {currentTime.toLocaleTimeString()} • {currentTime.toLocaleDateString()}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Overview Cards */}
      <div className="row mb-4">
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card stats-card h-100" style={{ 
            background: theme.primary, 
            border: 'none', 
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            transform: 'translateY(0)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
            <div className="card-body text-white p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h2 className="card-title mb-1" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {animatedStats.totalUsers || 0}
                  </h2>
                  <p className="card-text mb-0" style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                    <i className="fas fa-users me-2"></i>Total Users
                  </p>
                </div>
                <div className="stats-icon" style={{ fontSize: '3rem', opacity: 0.7 }}>
                  <i className="fas fa-users"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card stats-card h-100" style={{ 
            background: theme.secondary, 
            border: 'none', 
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            transform: 'translateY(0)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
            <div className="card-body text-white p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h2 className="card-title mb-1" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {animatedStats.totalEnterprises || 0}
                  </h2>
                  <p className="card-text mb-0" style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                    <i className="fas fa-building me-2"></i>Enterprises
                  </p>
                </div>
                <div className="stats-icon" style={{ fontSize: '3rem', opacity: 0.7 }}>
                  <i className="fas fa-building"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card stats-card h-100" style={{ 
            background: theme.accent, 
            border: 'none', 
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            transform: 'translateY(0)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
            <div className="card-body text-white p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h2 className="card-title mb-1" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {animatedStats.totalEmployees || 0}
                  </h2>
                  <p className="card-text mb-0" style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                    <i className="fas fa-user-tie me-2"></i>Employees
                  </p>
                </div>
                <div className="stats-icon" style={{ fontSize: '3rem', opacity: 0.7 }}>
                  <i className="fas fa-user-tie"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card stats-card h-100" style={{ 
            background: theme.success, 
            border: 'none', 
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            transform: 'translateY(0)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
            <div className="card-body text-white p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h2 className="card-title mb-1" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    {animatedStats.totalProducts || 0}
                  </h2>
                  <p className="card-text mb-0" style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                    <i className="fas fa-box me-2"></i>Products
                  </p>
                </div>
                <div className="stats-icon" style={{ fontSize: '3rem', opacity: 0.7 }}>
                  <i className="fas fa-box"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Cards */}
      <div className="row mb-4">
        <div className="col-md-6 mb-4">
          <div className="card h-100" style={{ 
            borderRadius: '15px', 
            border: 'none',
            boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
            background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)'
          }}>
            <div className="card-header" style={{ 
              background: theme.warning, 
              color: 'white', 
              borderRadius: '15px 15px 0 0',
              border: 'none'
            }}>
              <h5 className="mb-0">
                <i className="fas fa-chart-pie me-2"></i>User Status
              </h5>
            </div>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold">Active Users:</span>
                <span className="badge bg-success fs-6 px-3 py-2">{stats.overview.activeUsers}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-bold">Total Users:</span>
                <span className="badge bg-primary fs-6 px-3 py-2">{stats.overview.totalUsers}</span>
              </div>
              <div className="progress mt-3" style={{ height: '8px', borderRadius: '10px' }}>
                <div 
                  className="progress-bar" 
                  style={{ 
                    width: `${(stats.overview.activeUsers / stats.overview.totalUsers) * 100}%`,
                    background: theme.success,
                    borderRadius: '10px'
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 mb-4">
          <div className="card h-100" style={{ 
            borderRadius: '15px', 
            border: 'none',
            boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
            background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)'
          }}>
            <div className="card-header" style={{ 
              background: theme.info, 
              color: 'white', 
              borderRadius: '15px 15px 0 0',
              border: 'none'
            }}>
              <h5 className="mb-0">
                <i className="fas fa-building me-2"></i>Enterprise Status
              </h5>
            </div>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold">Active Enterprises:</span>
                <span className="badge bg-success fs-6 px-3 py-2">{stats.overview.activeEnterprises}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-bold">Total Enterprises:</span>
                <span className="badge bg-primary fs-6 px-3 py-2">{stats.overview.totalEnterprises}</span>
              </div>
              <div className="progress mt-3" style={{ height: '8px', borderRadius: '10px' }}>
                <div 
                  className="progress-bar" 
                  style={{ 
                    width: `${(stats.overview.activeEnterprises / stats.overview.totalEnterprises) * 100}%`,
                    background: theme.info,
                    borderRadius: '10px'
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Role Distribution & Recent Activity */}
      <div className="row mb-4">
        <div className="col-md-6 mb-4">
          <div className="card h-100" style={{ 
            borderRadius: '15px', 
            border: 'none',
            boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
            background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)'
          }}>
            <div className="card-header" style={{ 
              background: theme.primary, 
              color: 'white', 
              borderRadius: '15px 15px 0 0',
              border: 'none'
            }}>
              <h5 className="mb-0">
                <i className="fas fa-users-cog me-2"></i>Role Distribution
              </h5>
            </div>
            <div className="card-body p-4">
              {stats.roleStats.map((role, index) => (
                <div key={index} className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center">
                    <div className="role-color me-3" style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: index === 0 ? theme.primary : 
                                 index === 1 ? theme.secondary : theme.accent
                    }}></div>
                    <span className="fw-bold">{role.name}:</span>
                  </div>
                  <span className="badge bg-light text-dark fs-6 px-3 py-2">
                    {role.userCount} users
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="col-md-6 mb-4">
          <div className="card h-100" style={{ 
            borderRadius: '15px', 
            border: 'none',
            boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
            background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)'
          }}>
            <div className="card-header" style={{ 
              background: theme.secondary, 
              color: 'white', 
              borderRadius: '15px 15px 0 0',
              border: 'none'
            }}>
              <h5 className="mb-0">
                <i className="fas fa-clock me-2"></i>Recent Activity (Last 7 Days)
              </h5>
            </div>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold">
                  <i className="fas fa-user-plus me-2 text-success"></i>New Users:
                </span>
                <span className="badge bg-success fs-6 px-3 py-2">{stats.recentActivity.recentUsers}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold">
                  <i className="fas fa-user-tie me-2 text-info"></i>New Employees:
                </span>
                <span className="badge bg-info fs-6 px-3 py-2">{stats.recentActivity.recentEmployees}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-bold">
                  <i className="fas fa-box me-2 text-warning"></i>New Products:
                </span>
                <span className="badge bg-warning fs-6 px-3 py-2">{stats.recentActivity.recentProducts}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
