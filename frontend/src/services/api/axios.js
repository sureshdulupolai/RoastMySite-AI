import axios from 'axios';

// Create standard axios instance
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor for mock auth tokens
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('roastmysite_session');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Helper function to simulate network latency
export const simulateLatency = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms));

export default api;
