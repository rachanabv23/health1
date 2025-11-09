import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Hospital API
export const hospitalAPI = {
  getAll: (params) => api.get('/hospitals', { params }),
  getById: (id) => api.get(`/hospitals/${id}`),
  create: (data) => api.post('/hospitals', data),
  update: (id, data) => api.put(`/hospitals/${id}`, data),
  delete: (id) => api.delete(`/hospitals/${id}`),
  getFilterOptions: () => api.get('/hospitals/filters/options'),
}

// User Request API
export const userRequestAPI = {
  create: (data) => api.post('/user-requests', data),
  getAll: (params) => api.get('/user-requests', { params }),
  updateStatus: (id, data) => api.patch(`/user-requests/${id}/status`, data),
}

// Admin API
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
}

export default api