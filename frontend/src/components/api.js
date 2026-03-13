import axios from 'axios';

// Task 3: Use environment variable for API base URL
const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

const api = axios.create({ baseURL: BASE_URL });

export const checkHealth   = ()         => api.get('/api/health');
export const getProducts   = ()         => api.get('/api/products');
export const addProduct    = (data)     => api.post('/api/products', data);
export const updateProduct = (id, data) => api.put(`/api/products/${id}`, data);
export const deleteProduct = (id)       => api.delete(`/api/products/${id}`);
