import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' });
api.interceptors.request.use(config => { const token = localStorage.getItem('smartproject-token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
api.interceptors.response.use(response => response, error => { if (error.response?.status === 401 && localStorage.getItem('smartproject-token')) { localStorage.removeItem('smartproject-token'); window.dispatchEvent(new Event('auth-expired')); } return Promise.reject(error); });
export const messageOf = error => error.response?.data?.message || 'Could not connect to SmartProject AI. Check that the backend is running.';
export default api;
