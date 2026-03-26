import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar/Navbar';
import MovieCard from '../components/MovieCard/MovieCard';
import Footer from '../components/Footer/Footer';
import { watchlistService } from '../services/api';

export default function MyList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    try {
      const { data } = await watchlistService.getAll();
      setMovies(data);
    } catch {
      toast.error('Erro ao carregar sua lista');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchList(); }, []);

  const handleRemove = async (movieId) => {
    try {
      await watchlistService.remove(movieId);
      setMovies(prev => prev.filter(m => m.id !== movieId));
      toast.info('Removido da lista');
    } catch {
      toast.error('Erro ao remover');
    }
  };

  return (
    <div style={{ background: '#141414', minHeight: '100vh', paddingTop: '80px' }}>
      <Navbar />
      <div style={{ padding: '2rem 4%' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', fontFamily: 'var(--font-display)', letterSpacing: 1, marginBottom: '2rem' }}>
          Minha Lista
        </h1>

        {loading ? (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ width: 200, height: 300, borderRadius: 6 }} />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <div style={{ color: '#aaa', textAlign: 'center', paddingTop: '4rem' }}>
            <p style={{ fontSize: '1.2rem' }}>Sua lista está vazia.</p>
            <p>Adicione filmes e séries para assistir depois!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {movies.map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                inWatchlist={true}
                onWatchlistToggle={handleRemove}
              />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
