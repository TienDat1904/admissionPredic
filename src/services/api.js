import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // Mock API endpoint
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: Request interceptor for auth token if needed later
api.interceptors.request.use((config) => {
  const user = localStorage.getItem('user');
  if (user) {
    config.headers.Authorization = `Bearer ${JSON.parse(user).id}`;
  }
  return config;
});

export default api;

