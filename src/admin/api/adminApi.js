// src/admin/api/adminApi.js
import axios from '../../api/axios';

export const adminApi = {
  login: (credentials) => axios.post('/admin/login', credentials),
  getProfile: () => axios.get('/admin/profile'),
  updateProfile: (data) => axios.put('/admin/profile', data),
};

// Request interceptor to add token
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});