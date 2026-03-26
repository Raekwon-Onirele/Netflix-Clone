import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor de resposta — lida com 401 globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('nc_token');
      localStorage.removeItem('nc_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const moviesService = {
  getAll: (params) => api.get('/movies', { params }),
  getFeatured: () => api.get('/movies/featured'),
  getById: (id) => api.get(`/movies/${id}`),
  getGenres: () => api.get('/movies/genres'),
};

export const authService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

export const watchlistService = {
  getAll: () => api.get('/watchlist'),
  add: (movieId) => api.post(`/watchlist/${movieId}`),
  remove: (movieId) => api.delete(`/watchlist/${movieId}`),
};

export default api;
