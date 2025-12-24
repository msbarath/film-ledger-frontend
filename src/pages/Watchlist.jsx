// Watchlist page for managing saved movies
import { useState } from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import MovieJournal from '../components/MovieJournal';
import './Watchlist.css';

const Watchlist = () => {
  const { watchlist, removeFromWatchlist, updateMovieJournal } = useWatchlist();
  const [editingMovie, setEditingMovie] = useState(null);

  if (watchlist.length === 0) {
    return (
      <div className="watchlist-page">
        <div className="empty-state">
          <div className="empty-icon">No Movies</div>
          <h2>Your Watchlist is Empty</h2>
          <p>Start exploring and add movies to your watchlist!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="watchlist-page">
      <div className="watchlist-header">
        <h1>My Watchlist</h1>
        <span className="watchlist-count">{watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'}</span>
      </div>

      <div className="watchlist-grid">
        {watchlist.map((movie) => (
          <div key={movie.id} className="watchlist-item fade-in">
            <div className="watchlist-poster">
              <img 
                src={movie.poster_path || 'https://via.placeholder.com/500x750?text=No+Poster'} 
                alt={movie.title} 
              />
            </div>
            <div className="watchlist-info">
              <h3>{movie.title}</h3>
              <div className="watchlist-meta">
                <span>{movie.release_date || 'N/A'}</span>
                <span>{movie.vote_average?.toFixed(1) || 'N/A'}</span>
              </div>
              
              {movie.journal && (
                <div className="journal-preview">
                  <div className="journal-rating">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < movie.journal.rating ? 'star-filled' : 'star-empty'}>★</span>
                    ))}
                  </div>
                  {movie.journal.watchDate && <div className="journal-date">Watched: {new Date(movie.journal.watchDate).toLocaleDateString()}</div>}
                  {movie.journal.review && <p className="journal-review">{movie.journal.review}</p>}
                </div>
              )}
              
              <div className="watchlist-actions">
                <button onClick={() => setEditingMovie(movie)} className="edit-btn">
                  {movie.journal ? 'Edit Journal' : 'Add Journal'}
                </button>
                <button onClick={() => removeFromWatchlist(movie.id)} className="remove-btn">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingMovie && (
        <MovieJournal
          movie={editingMovie}
          initialData={editingMovie.journal}
          onClose={() => setEditingMovie(null)}
          onSave={(data) => {
            updateMovieJournal(editingMovie.id, data);
            setEditingMovie(null);
          }}
        />
      )}
    </div>
  );
};

export default Watchlist;
