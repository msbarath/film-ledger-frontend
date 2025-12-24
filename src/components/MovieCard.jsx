// Movie card component for displaying movie details
import { useState } from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import MovieJournal from './MovieJournal';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist, updateMovieJournal } = useWatchlist();
  const [showJournal, setShowJournal] = useState(false);
  const inWatchlist = isInWatchlist(movie.id);

  const handleToggleWatchlist = () => {
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const handleJournalSave = (journalData) => {
    if (!inWatchlist) {
      addToWatchlist(movie);
    }
    updateMovieJournal(movie.id, journalData);
  };

  const posterUrl = movie.poster_path || 'https://via.placeholder.com/500x750?text=No+Poster';

  return (
    <>
      <div className="movie-card fade-in">
        <div className="movie-poster">
          <img src={posterUrl} alt={movie.title} loading="lazy" />
          <div className="movie-overlay">
            <button onClick={handleToggleWatchlist} className="watchlist-btn">
              {inWatchlist ? 'In Watchlist' : '+ Add to Watchlist'}
            </button>
            <button onClick={() => setShowJournal(true)} className="journal-btn">
              Journal
            </button>
          </div>
        </div>
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <div className="movie-meta">
            <span className="movie-year">{movie.release_date || 'N/A'}</span>
            <span className="movie-rating">{movie.vote_average?.toFixed(1) || 'N/A'}</span>
          </div>
        </div>
      </div>
      {showJournal && (
        <MovieJournal
          movie={movie}
          onClose={() => setShowJournal(false)}
          onSave={handleJournalSave}
        />
      )}
    </>
  );
};

export default MovieCard;
