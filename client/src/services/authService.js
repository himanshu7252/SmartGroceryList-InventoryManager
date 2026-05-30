import api from './api';

const registerUser = (payload) => api.post('/auth/register', payload);
const loginUser = (payload) => api.post('/auth/login', payload);
const getCurrentUser = () => api.get('/auth/me');

export { registerUser, loginUser, getCurrentUser };