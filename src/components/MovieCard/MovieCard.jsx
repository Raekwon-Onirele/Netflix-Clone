import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlay, FiPlus, FiCheck, FiThumbsUp, FiChevronDown } from 'react-icons/fi';
import './MovieCard.css';

export default function MovieCard({ movie, onWatchlistToggle, inWatchlist }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className={`movie-card ${hovered ? 'movie-card--hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Thumbnail */}
      <div className="movie-card__thumb">
        <img
          src={movie.thumbnail_url || `https://picsum.photos/seed/${movie.id}/300/450`}
          alt={movie.title}
          loading="lazy"
        />
      </div>

      {/* Hover overlay */}
      <div className="movie-card__overlay">
        <img
          src={movie.banner_url || movie.thumbnail_url}
          alt={movie.title}
          className="movie-card__banner"
        />
        <div className="movie-card__info">
          <div className="movie-card__actions">
            <button
              className="movie-card__action-btn movie-card__action-btn--play"
              onClick={() => navigate(`/movie/${movie.id}`)}
              title="Assistir"
            >
              <FiPlay size={16} fill="#000" />
            </button>
            <button
              className="movie-card__action-btn"
              onClick={() => onWatchlistToggle && onWatchlistToggle(movie.id)}
              title={inWatchlist ? 'Remover da lista' : 'Adicionar à lista'}
            >
              {inWatchlist ? <FiCheck size={16} /> : <FiPlus size={16} />}
            </button>
            <button className="movie-card__action-btn" title="Curtir">
              <FiThumbsUp size={16} />
            </button>
            <button
              className="movie-card__action-btn movie-card__action-btn--more"
              onClick={() => navigate(`/movie/${movie.id}`)}
              title="Mais detalhes"
            >
              <FiChevronDown size={16} />
            </button>
          </div>

          <h3 className="movie-card__title">{movie.title}</h3>

          <div className="movie-card__meta">
            <span className="movie-card__rating">⭐ {movie.rating}</span>
            <span className="movie-card__age">{movie.age_rating}+</span>
            <span className="movie-card__type badge">
              {movie.type === 'series' ? 'Série' : 'Filme'}
            </span>
          </div>

          {movie.genres && (
            <p className="movie-card__genres">{movie.genres}</p>
          )}
        </div>
      </div>
    </div>
  );
}
