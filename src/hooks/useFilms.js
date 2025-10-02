import { useState, useEffect } from 'react';
import { filmsAPI } from '../services/api';

export const useFilms = () => {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadUserFilms = async () => {
    setLoading(true);
    try {
      const response = await filmsAPI.getUsersFilms();
      setFilms(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка загрузки фильмов');
    } finally {
      setLoading(false);
    }
  };

  const searchFilms = async (query, filters = {}) => {
    setLoading(true);
    try {
      const response = await filmsAPI.searchFilms(query, filters);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка поиска');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const addToWatchlist = async (filmId, listType = 'wantToWatch') => {
    try {
      await filmsAPI.addFilmToList(filmId, listType);
      await loadUserFilms(); // Перезагружаем список
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.message || 'Ошибка добавления' 
      };
    }
  };

  const getCompatibleMovies = async (userPreferences, maxDuration = null) => {
    try {
      const response = await filmsAPI.getGroupRecommendations(userPreferences, maxDuration);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка подбора фильмов');
      return [];
    }
  };

  return {
    films,
    loading,
    error,
    loadUserFilms,
    searchFilms,
    addToWatchlist,
    getCompatibleMovies
  };
};"" 
