import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import MovieRow from '../components/MovieRow/MovieRow';
import Footer from '../components/Footer/Footer';
import { useMovies, useFeatured } from '../hooks/useMovies';
import { watchlistService } from '../services/api';

export default function Browse() {
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type');
  const search = searchParams.get('search');

  const { featured } = useFeatured();
  const { movies: allMovies, loading } = useMovies({ type, search });
  const { movies: actionMovies, loading: loadingAction } = useMovies({ genre: 'acao' });
  const { movies: scifiMovies, loading: loadingScifi } = useMovies({ genre: 'ficcao-cientifica' });
  const { movies: dramaMovies, loading: loadingDrama } = useMovies({ genre: 'drama' });

  const [watchlistIds, setWatchlistIds] = useState([]);

  const fetchWatchlist = useCallback(async () => {
    try {
      const { data } = await watchlistService.getAll();
      setWatchlistIds(data.map(m => m.id));
    } catch {}
  }, []);

  useEffect(() => { fetchWatchlist(); }, [fetchWatchlist]);

  const handleWatchlistToggle = async (movieId) => {
    const inList = watchlistIds.includes(movieId);
    try {
      if (inList) {
        await watchlistService.remove(movieId);
        setWatchlistIds(prev => prev.filter(id => id !== movieId));
        toast.info('Removido da sua lista');
      } else {
        await watchlistService.add(movieId);
        setWatchlistIds(prev => [...prev, movieId]);
        toast.success('Adicionado à sua lista!');
      }
    } catch {
      toast.error('Erro ao atualizar lista');
    }
  };

  const showHero = !type && !search;

  return (
    <div style={{ background: '#141414', minHeight: '100vh' }}>
      <Navbar />
      {showHero && <Hero movie={featured} />}

      <div style={{ paddingTop: showHero ? 0 : '80px' }}>
        {search && (
          <div style={{ padding: '2rem 4% 0' }}>
            <h2 style={{ color: '#fff', fontSize: '1.4rem' }}>
              Resultados para: <em style={{ color: '#aaa' }}>{search}</em>
            </h2>
          </div>
        )}

        {(search || type) ? (
          <MovieRow
            title={type === 'series' ? 'Séries' : type === 'movie' ? 'Filmes' : `Resultados: "${search}"`}
            movies={allMovies}
            watchlist={watchlistIds}
            onWatchlistToggle={handleWatchlistToggle}
            loading={loading}
          />
        ) : (
          <>
            <MovieRow title="Em alta" movies={allMovies} watchlist={watchlistIds} onWatchlistToggle={handleWatchlistToggle} loading={loading} />
            <MovieRow title="Ação" movies={actionMovies} watchlist={watchlistIds} onWatchlistToggle={handleWatchlistToggle} loading={loadingAction} />
            <MovieRow title="Ficção Científica" movies={scifiMovies} watchlist={watchlistIds} onWatchlistToggle={handleWatchlistToggle} loading={loadingScifi} />
            <MovieRow title="Drama" movies={dramaMovies} watchlist={watchlistIds} onWatchlistToggle={handleWatchlistToggle} loading={loadingDrama} />
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
