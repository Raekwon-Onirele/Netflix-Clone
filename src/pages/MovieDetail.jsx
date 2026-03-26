import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiPlay, FiPlus, FiCheck, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar/Navbar';
import { moviesService, watchlistService } from '../services/api';
import './MovieDetail.css';

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      moviesService.getById(id),
      watchlistService.getAll(),
    ]).then(([movieRes, listRes]) => {
      setMovie(movieRes.data);
      setInWatchlist(listRes.data.some(m => m.id === Number(id)));
    }).catch(() => toast.error('Erro ao carregar filme'))
      .finally(() => setLoading(false));
  }, [id]);

  const toggleWatchlist = async () => {
    try {
      if (inWatchlist) {
        await watchlistService.remove(id);
        setInWatchlist(false);
        toast.info('Removido da lista');
      } else {
        await watchlistService.add(id);
        setInWatchlist(true);
        toast.success('Adicionado à lista!');
      }
    } catch { toast.error('Erro ao atualizar lista'); }
  };

  if (loading) return (
    <div style={{ background: '#141414', minHeight: '100vh' }}>
      <Navbar />
      <div className="skeleton" style={{ height: '60vh', margin: '80px 0 0' }} />
    </div>
  );

  if (!movie) return null;

  return (
    <div className="detail-page">
      <Navbar />
      <div className="detail-banner" style={{ backgroundImage: `url(${movie.banner_url})` }}>
        <div className="detail-banner__overlay" />
        <button className="detail-back" onClick={() => navigate(-1)}>
          <FiArrowLeft size={20} /> Voltar
        </button>
      </div>

      <div className="detail-content fade-in">
        <h1 className="detail-title">{movie.title}</h1>

        <div className="detail-meta">
          <span className="detail-rating">⭐ {movie.rating}</span>
          <span>{movie.release_year}</span>
          <span className="detail-age">{movie.age_rating}+</span>
          {movie.duration_min && <span>{movie.duration_min} min</span>}
          {movie.seasons && <span>{movie.seasons} temporada{movie.seasons > 1 ? 's' : ''}</span>}
          <span className="detail-type">{movie.type === 'series' ? 'Série' : 'Filme'}</span>
        </div>

        <div className="detail-actions">
          <button className="detail-btn detail-btn--play">
            <FiPlay size={20} fill="#000" /> Assistir
          </button>
          <button className="detail-btn detail-btn--list" onClick={toggleWatchlist}>
            {inWatchlist ? <><FiCheck size={20} /> Na lista</> : <><FiPlus size={20} /> Minha lista</>}
          </button>
        </div>

        <p className="detail-description">{movie.description}</p>

        {movie.genres && (
          <p className="detail-genres">
            <span>Gêneros: </span>{movie.genres}
          </p>
        )}
      </div>
    </div>
  );
}
