import React, { useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import MovieCard from '../MovieCard/MovieCard';
import './MovieRow.css';

export default function MovieRow({ title, movies = [], watchlist = [], onWatchlistToggle, loading }) {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: dir * 820, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="movie-row">
        <h2 className="movie-row__title">{title}</h2>
        <div className="movie-row__track">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ width: 200, height: 300, borderRadius: 6, flexShrink: 0 }} />
          ))}
        </div>
      </div>
    );
  }

  if (!movies.length) return null;

  return (
    <div className="movie-row">
      <h2 className="movie-row__title">{title}</h2>
      <div className="movie-row__wrapper">
        <button className="movie-row__arrow movie-row__arrow--left" onClick={() => scroll(-1)}>
          <FiChevronLeft size={28} />
        </button>
        <div className="movie-row__track" ref={rowRef}>
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              inWatchlist={watchlist.includes(movie.id)}
              onWatchlistToggle={onWatchlistToggle}
            />
          ))}
        </div>
        <button className="movie-row__arrow movie-row__arrow--right" onClick={() => scroll(1)}>
          <FiChevronRight size={28} />
        </button>
      </div>
    </div>
  );
}
