// About page with project information
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1>About FilmLedger</h1>
        
        <section className="about-section">
          <h2>Your Personal Movie Journey Tracker</h2>
          <p>
            FilmLedger is more than just a watchlist—it's your complete movie companion. 
            Track what you watch, rate your favorites, and build your cinematic journey 
            with our journaling system.
          </p>
        </section>

        <section className="about-section">
          <h2>Unique Features</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">Journal</div>
              <h3>Movie Journal</h3>
              <p>Rate movies and write personal reviews for every film you watch</p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">Watchlist</div>
              <h3>Smart Watchlist</h3>
              <p>Organize movies with ratings, watch dates, and personal notes</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">Discover</div>
              <h3>Discover Movies</h3>
              <p>Explore thousands of movies with real-time data from TMDB and OMDB</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">Theme</div>
              <h3>Dark Mode</h3>
              <p>Switch between light and dark themes for comfortable viewing</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Why FilmLedger?</h2>
          <p>
            FilmLedger focuses on your personal connection 
            to films. We believe movies are more than just entertainment—they're experiences 
            worth remembering. Our journaling features help you track not just what you watched, 
            but what you thought about each film.
          </p>
        </section>


      </div>
    </div>
  );
};

export default About;
