// Explore page for searching and browsing movies
import { useState, useEffect } from 'react';
import { movieAPI } from '../utils/api';
import MovieCard from '../components/MovieCard';
import './Explore.css';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [category, setCategory] = useState('popular');

  useEffect(() => {
    fetchMovies(category);
  }, [category]);

  const fetchMovies = async (cat) => {
    setLoading(true);
    setError('');
    try {
      let data;
      if (cat === 'trending') data = await movieAPI.getTrending();
      else if (cat === 'top-rated') data = await movieAPI.getTopRated();
      else if (cat === 'now-playing') data = await movieAPI.getNowPlaying();
      else data = await movieAPI.getPopular();
      setMovies(data.results || []);
    } catch (err) {
      setError('Unable to connect to server. Make sure backend is running on port 2005.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const data = await movieAPI.searchMovies(searchQuery);
      setMovies(data.results || []);
      if (!data.results || data.results.length === 0) {
        setError('No movies found. Try a different search term.');
      }
    } catch (err) {
      setError('Failed to search movies. Make sure backend is running.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="explore-page">
      <div className="explore-header">
        <h1>Explore Movies</h1>
        <div className="category-tabs">
          <button className={category === 'popular' ? 'active' : ''} onClick={() => { setCategory('popular'); setHasSearched(false); }}>Popular</button>
          <button className={category === 'trending' ? 'active' : ''} onClick={() => { setCategory('trending'); setHasSearched(false); }}>Trending</button>
          <button className={category === 'top-rated' ? 'active' : ''} onClick={() => { setCategory('top-rated'); setHasSearched(false); }}>Top Rated</button>
          <button className={category === 'now-playing' ? 'active' : ''} onClick={() => { setCategory('now-playing'); setHasSearched(false); }}>Now Playing</button>
        </div>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search for movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">Search</button>
        </form>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <div className="movies-grid">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="skeleton-card skeleton"></div>
          ))}
        </div>
      ) : (
        <>
          {!hasSearched && movies.length > 0 && (
            <h2 className="section-title">Popular Movies</h2>
          )}
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Explore;
