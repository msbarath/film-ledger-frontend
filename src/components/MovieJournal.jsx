// Movie journal modal for ratings and reviews
import { useState, useEffect } from 'react';
import './MovieJournal.css';

const MovieJournal = ({ movie, initialData, onClose, onSave }) => {
  const [rating, setRating] = useState(initialData?.rating || 0);
  const [review, setReview] = useState(initialData?.review || '');
  const [watchDate, setWatchDate] = useState(initialData?.watchDate || new Date().toISOString().split('T')[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ movieId: movie.id, rating, review, watchDate });
    onClose();
  };

  return (
    <div className="journal-overlay" onClick={onClose}>
      <div className="journal-modal" onClick={(e) => e.stopPropagation()}>
        <button className="journal-close" onClick={onClose}>×</button>
        <h2>Movie Journal</h2>
        <p className="journal-movie-title">{movie.title}</p>
        
        <form onSubmit={handleSubmit}>
          <div className="journal-section">
            <label>Rating</label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={star <= rating ? 'star filled' : 'star'}
                  onClick={() => setRating(star)}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="journal-section">
            <label>Watch Date</label>
            <input
              type="date"
              value={watchDate}
              onChange={(e) => setWatchDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="journal-section">
            <label>Your Thoughts</label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="What did you think about this movie?"
              rows="4"
            />
          </div>

          <button type="submit" className="journal-save-btn">Save Entry</button>
        </form>
      </div>
    </div>
  );
};

export default MovieJournal;
