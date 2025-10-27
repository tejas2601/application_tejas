import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  register: (userData) => api.post('/api/auth/register', userData),
  getProfile: () => api.get('/api/auth/profile')
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/api/users'),
  getById: (id) => api.get(`/api/users/${id}`),
  create: (userData) => api.post('/api/users', userData),
  update: (id, userData) => api.put(`/api/users/${id}`, userData),
  delete: (id) => api.delete(`/api/users/${id}`)
};

// Roles API
export const rolesAPI = {
  getAll: () => api.get('/api/roles'),
  getById: (id) => api.get(`/api/roles/${id}`),
  create: (roleData) => api.post('/api/roles', roleData),
  update: (id, roleData) => api.put(`/api/roles/${id}`, roleData),
  delete: (id) => api.delete(`/api/roles/${id}`)
};

// Enterprises API
export const enterprisesAPI = {
  getAll: () => api.get('/api/enterprises'),
  getById: (id) => api.get(`/api/enterprises/${id}`),
  create: (enterpriseData) => api.post('/api/enterprises', enterpriseData),
  update: (id, enterpriseData) => api.put(`/api/enterprises/${id}`, enterpriseData),
  delete: (id) => api.delete(`/api/enterprises/${id}`)
};

// Employees API
export const employeesAPI = {
  getAll: () => api.get('/api/employees'),
  getById: (id) => api.get(`/api/employees/${id}`),
  create: (employeeData) => api.post('/api/employees', employeeData),
  update: (id, employeeData) => api.put(`/api/employees/${id}`, employeeData),
  delete: (id) => api.delete(`/api/employees/${id}`)
};

// Products API
export const productsAPI = {
  getAll: () => api.get('/api/products'),
  getById: (id) => api.get(`/api/products/${id}`),
  create: (productData) => api.post('/api/products', productData),
  update: (id, productData) => api.put(`/api/products/${id}`, productData),
  delete: (id) => api.delete(`/api/products/${id}`)
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/api/dashboard/stats')
};

export default api;
