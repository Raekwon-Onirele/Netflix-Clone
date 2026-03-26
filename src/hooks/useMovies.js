import { useState, useEffect, useCallback } from 'react';
import { moviesService } from '../services/api';

export const useMovies = (params = {}) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await moviesService.getAll(params);
      setMovies(data);
    } catch (err) {
      setError('Erro ao carregar filmes. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetchMovies(); }, [fetchMovies]);

  return { movies, loading, error, refetch: fetchMovies };
};

export const useFeatured = () => {
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    moviesService.getFeatured()
      .then(({ data }) => setFeatured(data))
      .catch(() => setFeatured(null))
      .finally(() => setLoading(false));
  }, []);

  return { featured, loading };
};
