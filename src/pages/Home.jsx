// Home page with login form
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { movieAPI } from '../utils/api';
import './Home.css';

const Home = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [backgroundMovies, setBackgroundMovies] = useState([]);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const fetchBackgroundMovies = async () => {
      try {
        const data = await movieAPI.getPopular();
        setBackgroundMovies(data.results.slice(0, 6));
      } catch (error) {
        console.error('Failed to fetch background movies');
      }
    };
    fetchBackgroundMovies();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !email.trim()) {
      setError('Please enter both username and email');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    login({ username: username.trim(), email: email.trim() });
    navigate('/dashboard');
  };

  return (
    <div className="home-page">
      <div className="hero-background">
        {backgroundMovies.map((movie, index) => (
          <div key={movie.id} className="bg-poster" style={{ animationDelay: `${index * 0.5}s` }}>
            {movie.poster_path && (
              <img src={movie.poster_path} alt="" />
            )}
          </div>
        ))}
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">FilmLedger</h1>
          <p className="hero-subtitle">Your Personal Movie Watchlist Platform</p>
          <p className="hero-description">
            Discover, track, and organize your favorite movies in one place. 
            Build your ultimate watchlist and never miss a great film again.
          </p>
        </div>

        <div className="login-card">
          <h2>Get Started</h2>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="off"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                autoComplete="off"
              />
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="get-started-btn">
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Home;
