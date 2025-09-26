import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [watchlist] = useState([
    {
      id: 1,
      title: 'Inception',
      year: 2010,
      genre: 'Sci-Fi',
      poster: '🎬',
      rating: 8.8
    },
    {
      id: 2,
      title: 'The Dark Knight',
      year: 2008,
      genre: 'Action',
      poster: '🎬',
      rating: 9.0
    },
    {
      id: 3,
      title: 'Interstellar',
      year: 2014,
      genre: 'Sci-Fi',
      poster: '🎬',
      rating: 8.6
    }
  ]);

  const quickActions = [
    {
      title: 'Discover Movies',
      description: 'Find new movies to watch',
      icon: '🔍',
      link: '/suggestions',
      color: '#8b5cf6'
    },
    {
      title: 'New Releases',
      description: 'Latest movies in theaters',
      icon: '🆕',
      link: '/new-releases',
      color: '#a855f7'
    },
    {
      title: 'Watch Sites',
      description: 'Find where to watch movies',
      icon: '📺',
      link: '/watch-sites',
      color: '#7c3aed'
    }
  ];

  return (
    <div className="container">
      <div className="page-header fade-in" style={{display: 'flex', alignItems: 'center', gap: '32px', justifyContent: 'flex-start'}}>
        <div style={{fontSize: '3.5rem', background: '#2d1457', borderRadius: '16px', padding: '18px 24px', boxShadow: '0 0 0 3px #a084e8, 0 0 0 6px #000', marginRight: '12px'}}>
          <span role="img" aria-label="avatar">👾</span>
        </div>
        <div>
          <h1 className="page-title pixel-text glow">Welcome Back!</h1>
          <p className="page-subtitle" style={{fontFamily: 'var(--pixel-font)', color: '#a084e8', fontSize: '1.1rem'}}>Ready for your next movie adventure?</p>
          <div style={{marginTop: '10px', fontFamily: 'var(--pixel-font)', color: '#ffeb3b', fontSize: '1rem'}}>“Movies touch our hearts and awaken our vision.”</div>
        </div>
      </div>

      <div className="home-content">
        {/* Quick Actions */}
        <section className="quick-actions-section">
          <h2 className="section-title pixel-text glow">Quick Actions</h2>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.link} className="quick-action-card">
                <div className="action-icon" style={{ backgroundColor: action.color }}>
                  {action.icon}
                </div>
                <div className="action-content">
                  <h3 className="action-title">{action.title}</h3>
                  <p className="action-description">{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Watchlist */}
        <section className="watchlist-section">
          <div className="section-header">
            <h2 className="section-title pixel-text glow">Your Watchlist</h2>
            <span className="watchlist-count">{watchlist.length} movies</span>
          </div>
          
          {watchlist.length > 0 ? (
            <div className="watchlist-grid">
              {watchlist.map((movie) => (
                <div key={movie.id} className="movie-card card">
                  <div className="movie-poster">
                    <span role="img" aria-label="clapperboard">🎬</span>
                  </div>
                  <div className="movie-info">
                    <h3 className="movie-title pixel-text">{movie.title}</h3>
                    <div className="movie-meta">
                      <span className="movie-year">{movie.year}</span>
                      <span className="movie-genre">{movie.genre}</span>
                    </div>
                    <div className="movie-rating">
                      <span className="rating-star">⭐</span>
                      <span className="rating-value">{movie.rating}</span>
                    </div>
                  </div>
                  <div className="movie-actions">
                    <button className="btn btn-small">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-watchlist">
              <div className="empty-icon">📽️</div>
              <h3>Your watchlist is empty</h3>
              <p>Start adding movies to your watchlist!</p>
              <Link to="/suggestions" className="btn">Discover Movies</Link>
            </div>
          )}
        </section>

        {/* Stats */}
        <section className="stats-section">
          <h2 className="section-title pixel-text glow">Your Stats</h2>
          <div className="stats-grid">
            <div className="stat-card card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <h3 className="stat-value">{watchlist.length}</h3>
                <p className="stat-label">Movies in Watchlist</p>
              </div>
            </div>
            <div className="stat-card card">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <h3 className="stat-value">12</h3>
                <p className="stat-label">Movies Watched</p>
              </div>
            </div>
            <div className="stat-card card">
              <div className="stat-icon">⭐</div>
              <div className="stat-content">
                <h3 className="stat-value">8.5</h3>
                <p className="stat-label">Average Rating</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home; 