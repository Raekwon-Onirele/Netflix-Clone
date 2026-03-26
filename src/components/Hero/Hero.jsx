import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlay, FiInfo } from 'react-icons/fi';
import './Hero.css';

export default function Hero({ movie }) {
  const navigate = useNavigate();

  if (!movie) return <div className="hero-skeleton skeleton" />;

  return (
    <div className="hero" style={{ backgroundImage: `url(${movie.banner_url})` }}>
      <div className="hero__overlay" />
      <div className="hero__content fade-in">
        <h1 className="hero__title">{movie.title}</h1>
        <div className="hero__meta">
          <span className="hero__rating">⭐ {movie.rating}</span>
          <span className="hero__year">{movie.release_year}</span>
          <span className="hero__age">{movie.age_rating}+</span>
          {movie.duration_min && <span>{movie.duration_min} min</span>}
          {movie.seasons && <span>{movie.seasons} temporadas</span>}
        </div>
        <p className="hero__description">{movie.description}</p>
        <div className="hero__actions">
          <button
            className="hero__btn hero__btn--play"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <FiPlay size={20} fill="#000" />
            Assistir
          </button>
          <button
            className="hero__btn hero__btn--info"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <FiInfo size={20} />
            Mais Informações
          </button>
        </div>
      </div>
      <div className="hero__fade-bottom" />
    </div>
  );
}
