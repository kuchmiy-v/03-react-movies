import { useEffect, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import type { Movie } from '../../types/movie';
import css from './MovieModal.module.css';

interface MovieModalProps {
  movie: Movie | null;
  onClose: () => void;
}

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    if (!movie) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [movie, onClose]);

  if (!movie) return null;

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : 'https://via.placeholder.com/780x439?text=No+Backdrop';

  return createPortal(
    <div className={css.overlay} onClick={handleBackdropClick}>
      <div className={css.modal}>
        <div className={css.content}>
          <button
            type="button"
            onClick={onClose}
            className={css.closeBtn}
            aria-label="Close"
          >
            &times;
          </button>
          <img src={backdropUrl} alt={movie.title} className={css.image} />
          <div className={css.details}>
            <h2>{movie.title}</h2>
            <p className={css.releaseDate}>
              <strong>Release Date:</strong> {movie.release_date}
            </p>
            <p className={css.rating}>
              <strong>Rating:</strong> ⭐ {movie.vote_average.toFixed(1)} / 10
            </p>
            <p className={css.overview}>{movie.overview}</p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}