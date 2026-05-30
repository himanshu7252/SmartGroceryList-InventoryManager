import api from './api';

const getGroceryItems = (params = '') => api.get(`/grocery${params}`);
const createGroceryItem = (payload) => api.post('/grocery', payload);
const updateGroceryItem = (id, payload) => api.put(`/grocery/${id}`, payload);
const deleteGroceryItem = (id) => api.delete(`/grocery/${id}`);
const updateStock = (id, payload) => api.patch(`/grocery/${id}/stock`, payload);
const getDashboardSummary = () => api.get('/dashboard/summary');
const getDashboardAlerts = () => api.get('/dashboard/alerts');

export {
  getGroceryItems,
  createGroceryItem,
  updateGroceryItem,
  deleteGroceryItem,
  updateStock,
  getDashboardSummary,
  getDashboardAlerts
};