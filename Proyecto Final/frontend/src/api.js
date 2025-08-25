import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1', // Proxy y rutas backend
});

export default api;
