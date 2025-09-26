import React, { useState } from 'react';
import './NewReleases.css';

const NewReleases = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Releases', icon: '🎬' },
    { id: 'now-playing', name: 'Now Playing', icon: '🎭' },
    { id: 'coming-soon', name: 'Coming Soon', icon: '📅' },
    { id: 'recent', name: 'Recent', icon: '🆕' }
  ];

  const newReleases = [
    {
      id: 1,
      title: 'Dune: Part Two',
      year: 2024,
      genre: 'Sci-Fi',
      rating: 8.5,
      poster: '🎬',
      status: 'now-playing',
      releaseDate: '2024-03-01',
      description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
      director: 'Denis Villeneuve',
      cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson']
    },
    {
      id: 2,
      title: 'Poor Things',
      year: 2024,
      genre: 'Comedy',
      rating: 8.2,
      poster: '🎬',
      status: 'recent',
      releaseDate: '2024-01-15',
      description: 'The incredible tale about the fantastical evolution of Bella Baxter, a young woman brought back to life by the brilliant and unorthodox scientist Dr. Godwin Baxter.',
      director: 'Yorgos Lanthimos',
      cast: ['Emma Stone', 'Mark Ruffalo', 'Willem Dafoe']
    },
    {
      id: 3,
      title: 'The Batman',
      year: 2024,
      genre: 'Action',
      rating: 7.8,
      poster: '🎬',
      status: 'recent',
      releaseDate: '2024-02-15',
      description: 'In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.',
      director: 'Matt Reeves',
      cast: ['Robert Pattinson', 'Zoë Kravitz', 'Paul Dano']
    },
    {
      id: 4,
      title: 'Civil War',
      year: 2024,
      genre: 'Action',
      rating: 7.5,
      poster: '🎬',
      status: 'coming-soon',
      releaseDate: '2024-04-26',
      description: 'A journey across a dystopian future America, following a team of military-embedded journalists as they race against time to reach DC before rebel factions descend upon the White House.',
      director: 'Alex Garland',
      cast: ['Kirsten Dunst', 'Wagner Moura', 'Cailee Spaeny']
    },
    {
      id: 5,
      title: 'Furiosa: A Mad Max Saga',
      year: 2024,
      genre: 'Action',
      rating: 8.1,
      poster: '🎬',
      status: 'coming-soon',
      releaseDate: '2024-05-24',
      description: 'The origin story of renegade warrior Furiosa before she teamed up with Mad Max in a high-octane action-adventure.',
      director: 'George Miller',
      cast: ['Anya Taylor-Joy', 'Chris Hemsworth', 'Tom Burke']
    },
    {
      id: 6,
      title: 'Killers of the Flower Moon',
      year: 2024,
      genre: 'Drama',
      rating: 7.7,
      poster: '🎬',
      status: 'recent',
      releaseDate: '2024-01-20',
      description: 'When oil is discovered in 1920s Oklahoma under Osage Nation land, the Osage people are murdered one by one - until the FBI steps in to unravel the mystery.',
      director: 'Martin Scorsese',
      cast: ['Leonardo DiCaprio', 'Robert De Niro', 'Lily Gladstone']
    }
  ];

  const filteredReleases = newReleases.filter(movie => {
    if (selectedFilter === 'all') return true;
    return movie.status === selectedFilter;
  });

  const handleAddToWatchlist = (movieId) => {
    console.log(`Added movie ${movieId} to watchlist`);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="container">
      <div className="page-header fade-in">
        <h1 className="page-title pixel-text glow">New Releases</h1>
        <p className="page-subtitle">Discover the latest and upcoming movies</p>
      </div>

      <div className="new-releases-content">
        {/* Filters */}
        <div className="filters-section">
          <h2 className="section-title pixel-text glow">Filter by Status</h2>
          <div className="filters-grid">
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-card ${selectedFilter === filter.id ? 'active' : ''}`}
                onClick={() => setSelectedFilter(filter.id)}
              >
                <span className="filter-icon">{filter.icon}</span>
                <span className="filter-name">{filter.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Movies Grid */}
        <div className="releases-section">
          <div className="section-header">
            <h2 className="section-title pixel-text glow">
              {filters.find(f => f.id === selectedFilter)?.name}
            </h2>
            <span className="releases-count">{filteredReleases.length} movies</span>
          </div>

          {filteredReleases.length > 0 ? (
            <div className="releases-grid">
              {filteredReleases.map((movie) => (
                <div key={movie.id} className="release-card card">
                  <div className="release-poster">
                    {movie.poster}
                    <div className="release-status">
                      {movie.status === 'now-playing' && <span className="status-badge playing">Now Playing</span>}
                      {movie.status === 'coming-soon' && <span className="status-badge coming">Coming Soon</span>}
                      {movie.status === 'recent' && <span className="status-badge recent">Recent</span>}
                    </div>
                  </div>
                  
                  <div className="release-details">
                    <div className="release-header">
                      <h3 className="release-title">{movie.title}</h3>
                      <div className="release-rating">
                        <span className="rating-star">⭐</span>
                        <span className="rating-value">{movie.rating}</span>
                      </div>
                    </div>
                    
                    <div className="release-meta">
                      <span className="release-year">{movie.year}</span>
                      <span className="release-genre">{movie.genre}</span>
                      <span className="release-date">{formatDate(movie.releaseDate)}</span>
                    </div>
                    
                    <p className="release-description">{movie.description}</p>
                    
                    <div className="release-info">
                      <div className="info-item">
                        <span className="info-label">Director:</span>
                        <span className="info-value">{movie.director}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Cast:</span>
                        <span className="info-value">{movie.cast.join(', ')}</span>
                      </div>
                    </div>
                    
                    <div className="release-actions">
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleAddToWatchlist(movie.id)}
                      >
                        Add to Watchlist
                      </button>
                      <button className="btn btn-secondary">
                        View Trailer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-releases">
              <div className="no-releases-icon">📽️</div>
              <h3>No releases found</h3>
              <p>Try selecting a different filter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewReleases; 