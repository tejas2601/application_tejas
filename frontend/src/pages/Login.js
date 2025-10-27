import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setIsAnimating(true);

    // Add shake animation for failed attempts
    if (loginAttempts > 0) {
      setTimeout(() => setIsAnimating(false), 500);
    }

    const result = await login(formData);
    
    if (result.success) {
      // Success animation
      setIsAnimating(false);
      setTimeout(() => navigate('/dashboard'), 1000);
    } else {
      setError(result.message);
      setLoginAttempts(prev => prev + 1);
      setIsAnimating(false);
    }
    
    setLoading(false);
  };

  const demoCredentials = [
    { role: 'Admin', username: 'admin', password: 'admin123', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: '👑' },
    { role: 'Manager', username: 'manager1', password: 'manager123', color: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', icon: '👔' },
    { role: 'User', username: 'user1', password: 'user123', color: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', icon: '👤' }
  ];

  const fillCredentials = (username, password, role) => {
    setFormData({ username, password });
    setError('');
    setSelectedRole(role);
    setLoginAttempts(0);
    
    // Add visual feedback
    setTimeout(() => setSelectedRole(null), 2000);
  };

  return (
    <div className="login-container" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Animation */}
      <div className="background-shapes">
        <div className="shape shape-1" style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '100px',
          height: '100px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div className="shape shape-2" style={{
          position: 'absolute',
          top: '20%',
          right: '15%',
          width: '150px',
          height: '150px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite reverse'
        }}></div>
        <div className="shape shape-3" style={{
          position: 'absolute',
          bottom: '20%',
          left: '20%',
          width: '80px',
          height: '80px',
          background: 'rgba(255,255,255,0.08)',
          borderRadius: '50%',
          animation: 'float 7s ease-in-out infinite'
        }}></div>
        <div className="shape shape-4" style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '120px',
          height: '120px',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '50%',
          animation: 'float 9s ease-in-out infinite reverse'
        }}></div>
      </div>

      <div className={`login-card ${isAnimating ? 'shake' : ''} ${loginAttempts > 2 ? 'glow-error' : ''}`} style={{
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        boxShadow: loginAttempts > 2 ? '0 20px 40px rgba(255,0,0,0.3)' : '0 20px 40px rgba(0,0,0,0.1)',
        padding: '3rem',
        width: '450px',
        maxWidth: '90vw',
        position: 'relative',
        zIndex: 10,
        transform: isAnimating ? 'translateX(-10px)' : 'translateX(0)',
        transition: 'all 0.3s ease'
      }}>
        {/* Header */}
        <div className="text-center mb-4">
          <div className="logo-container mb-3" style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto',
            fontSize: '2rem',
            color: 'white',
            boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)'
          }}>
            <i className="fas fa-shield-alt"></i>
          </div>
          <h2 className="fw-bold mb-2" style={{ color: '#333' }}>RBAC System</h2>
          <p className="text-muted mb-0">Role-Based Access Control</p>
          <p className="text-muted small">Sign in to your account</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="alert alert-danger d-flex align-items-center" role="alert" style={{
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
            color: 'white',
            animation: 'slideDown 0.5s ease-out',
            boxShadow: '0 5px 15px rgba(255,107,107,0.3)'
          }}>
            <i className="fas fa-exclamation-triangle me-2"></i>
            <div>
              <strong>{error}</strong>
              {loginAttempts > 1 && (
                <div className="small mt-1">
                  Attempt {loginAttempts} - Try clicking a demo button below
                </div>
              )}
            </div>
          </div>
        )}

        {/* Success Message */}
        {loading && !error && (
          <div className="alert alert-success d-flex align-items-center" role="alert" style={{
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            color: 'white',
            animation: 'slideDown 0.5s ease-out',
            boxShadow: '0 5px 15px rgba(67,233,123,0.3)'
          }}>
            <i className="fas fa-spinner fa-spin me-2"></i>
            <strong>Authenticating...</strong>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-4">
          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-bold" style={{ color: '#555' }}>
              <i className="fas fa-user me-2"></i>Username
            </label>
            <input
              type="text"
              className="form-control form-control-lg"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              style={{
                borderRadius: '10px',
                border: '2px solid #e9ecef',
                padding: '0.75rem 1rem',
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label fw-bold" style={{ color: '#555' }}>
              <i className="fas fa-lock me-2"></i>Password
            </label>
            <div className="position-relative">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control form-control-lg"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                style={{
                  borderRadius: '10px',
                  border: '2px solid #e9ecef',
                  padding: '0.75rem 3rem 0.75rem 1rem',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
              />
              <button
                type="button"
                className="btn btn-link position-absolute end-0 top-50 translate-middle-y me-2"
                onClick={() => setShowPassword(!showPassword)}
                style={{ color: '#6c757d', border: 'none' }}
              >
                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg w-100"
            disabled={loading}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '10px',
              padding: '0.75rem',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              boxShadow: '0 5px 15px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Signing in...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt me-2"></i>
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="mt-4">
          <h6 className="text-center mb-3" style={{ color: '#666' }}>
            <i className="fas fa-key me-2"></i>Demo Credentials
          </h6>
          <div className="row g-2">
            {demoCredentials.map((cred, index) => (
              <div key={index} className="col-12">
                <button
                  className={`btn w-100 p-3 text-start ${selectedRole === cred.role ? 'selected-role' : ''}`}
                  onClick={() => fillCredentials(cred.username, cred.password, cred.role)}
                  style={{
                    background: cred.color,
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    transition: 'all 0.3s ease',
                    boxShadow: selectedRole === cred.role ? '0 8px 25px rgba(0,0,0,0.2)' : '0 3px 10px rgba(0,0,0,0.1)',
                    transform: selectedRole === cred.role ? 'scale(1.02)' : 'scale(1)',
                    animation: selectedRole === cred.role ? 'pulse 0.6s ease-in-out' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedRole !== cred.role) {
                      e.target.style.transform = 'translateY(-3px) scale(1.01)';
                      e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedRole !== cred.role) {
                      e.target.style.transform = 'translateY(0) scale(1)';
                      e.target.style.boxShadow = '0 3px 10px rgba(0,0,0,0.1)';
                    }
                  }}
                >
                  <div className="d-flex align-items-center">
                    <span className="me-3" style={{ 
                      fontSize: '1.2rem',
                      animation: selectedRole === cred.role ? 'bounce 0.6s ease-in-out' : 'none'
                    }}>
                      {cred.icon}
                    </span>
                    <div>
                      <div className="fw-bold">{cred.role}</div>
                      <small className="opacity-75">{cred.username} / {cred.password}</small>
                    </div>
                    {selectedRole === cred.role && (
                      <div className="ms-auto">
                        <i className="fas fa-check-circle" style={{ fontSize: '1.2rem' }}></i>
                      </div>
                    )}
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes glow-error {
          0%, 100% { box-shadow: 0 20px 40px rgba(255,0,0,0.3); }
          50% { box-shadow: 0 20px 40px rgba(255,0,0,0.6); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        
        .login-container {
          animation: fadeIn 1s ease-in-out;
        }
        
        .shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .glow-error {
          animation: glow-error 1s ease-in-out infinite;
        }
        
        .selected-role {
          animation: pulse 0.6s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Login;
