import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Перехватчик для добавления токена
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Перехватчик для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
};

export const filmsAPI = {
  getUsersFilms: () => api.get('/films/my'),
  searchFilms: (query, filters = {}) => 
    api.get('/films/search', { params: { q: query, ...filters } }),
  addFilm: (filmData) => api.post('/films', filmData),
  addFilmToList: (filmId, listType) => 
    api.post(`/films/${filmId}/lists`, { listType }),
  getGroupRecommendations: (preferences, maxDuration) =>
    api.post('/films/group-recommendations', { preferences, maxDuration }),
  getFilmDetails: (filmId) => api.get(`/films/${filmId}`),
};

export const roomsAPI = {
  createRoom: (roomData) => api.post('/rooms', roomData),
  getRoom: (roomId) => api.get(`/rooms/${roomId}`),
  joinRoom: (roomId) => api.post(`/rooms/${roomId}/join`),
  vote: (roomId, filmId) => api.post(`/rooms/${roomId}/vote`, { filmId }),
  getRoomResults: (roomId) => api.get(`/rooms/${roomId}/results`),
};

export default api;"" 
