import React, { useState } from 'react';
import './WatchSites.css';

const WatchSites = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('all');

  const platforms = [
    { id: 'all', name: 'All Platforms', icon: '📺' },
    { id: 'netflix', name: 'Netflix', icon: '🔴' },
    { id: 'amazon', name: 'Amazon Prime', icon: '🔵' },
    { id: 'disney', name: 'Disney+', icon: '🏰' },
    { id: 'hulu', name: 'Hulu', icon: '🟢' },
    { id: 'hbo', name: 'HBO Max', icon: '🟣' },
    { id: 'apple', name: 'Apple TV+', icon: '🍎' },
    { id: 'peacock', name: 'Peacock', icon: '🦚' }
  ];

  const movies = [
    {
      id: 1,
      title: 'Inception',
      year: 2010,
      genre: 'Sci-Fi',
      rating: 8.8,
      poster: '🎬',
      platforms: [
        { name: 'Netflix', available: true, price: 'Included' },
        { name: 'Amazon Prime', available: true, price: '$3.99' },
        { name: 'Apple TV+', available: false, price: null }
      ],
      description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.'
    },
    {
      id: 2,
      title: 'The Dark Knight',
      year: 2008,
      genre: 'Action',
      rating: 9.0,
      poster: '🎬',
      platforms: [
        { name: 'HBO Max', available: true, price: 'Included' },
        { name: 'Amazon Prime', available: true, price: '$2.99' },
        { name: 'Disney+', available: false, price: null }
      ],
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.'
    },
    {
      id: 3,
      title: 'Pulp Fiction',
      year: 1994,
      genre: 'Thriller',
      rating: 8.9,
      poster: '🎬',
      platforms: [
        { name: 'Netflix', available: true, price: 'Included' },
        { name: 'Hulu', available: true, price: 'Included' },
        { name: 'Peacock', available: false, price: null }
      ],
      description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.'
    },
    {
      id: 4,
      title: 'The Shawshank Redemption',
      year: 1994,
      genre: 'Drama',
      rating: 9.3,
      poster: '🎬',
      platforms: [
        { name: 'Netflix', available: true, price: 'Included' },
        { name: 'Amazon Prime', available: true, price: 'Included' },
        { name: 'HBO Max', available: false, price: null }
      ],
      description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.'
    },
    {
      id: 5,
      title: 'Forrest Gump',
      year: 1994,
      genre: 'Drama',
      rating: 8.8,
      poster: '🎬',
      platforms: [
        { name: 'Netflix', available: true, price: 'Included' },
        { name: 'Disney+', available: false, price: null },
        { name: 'Apple TV+', available: true, price: '$4.99' }
      ],
      description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.'
    },
    {
      id: 6,
      title: 'The Matrix',
      year: 1999,
      genre: 'Sci-Fi',
      rating: 8.7,
      poster: '🎬',
      platforms: [
        { name: 'HBO Max', available: true, price: 'Included' },
        { name: 'Amazon Prime', available: true, price: '$3.99' },
        { name: 'Hulu', available: false, price: null }
      ],
      description: 'A computer programmer discovers that reality as he knows it is a simulation created by machines, and joins a rebellion to break free.'
    }
  ];

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         movie.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedPlatform === 'all') {
      return matchesSearch;
    }
    
    const hasPlatform = movie.platforms.some(platform => 
      platform.name.toLowerCase().includes(selectedPlatform) && platform.available
    );
    
    return matchesSearch && hasPlatform;
  });

  const handleWatchNow = (platformName) => {
    console.log(`Opening ${platformName} to watch movie`);
    // In a real app, this would open the streaming platform
  };

  return (
    <div className="container">
      <div className="page-header fade-in">
        <h1 className="page-title pixel-text glow">Where to Watch</h1>
        <p className="page-subtitle">Find where to stream your favorite movies</p>
      </div>

      <div className="watch-sites-content">
        {/* Search */}
        <div className="search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search for movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input input"
              autoComplete="off"
            />
            <span className="search-icon">🔍</span>
            {/* Suggestion Box */}
            {searchQuery && (
              <div className="suggestion-box">
                {movies
                  .filter(movie => movie.title.toLowerCase().includes(searchQuery.toLowerCase()))
                  .slice(0, 5)
                  .map(movie => (
                    <div
                      key={movie.id}
                      className="suggestion-item"
                      onClick={() => setSearchQuery(movie.title)}
                    >
                      {movie.title}
                    </div>
                  ))}
                {/* If no suggestions */}
                {movies.filter(movie => movie.title.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                  <div className="suggestion-item no-suggestion">No suggestions found</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Platforms Filter */}
        <div className="platforms-section">
          <h2 className="section-title pixel-text glow">Streaming Platforms</h2>
          <div className="platforms-grid">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                className={`platform-card ${selectedPlatform === platform.id ? 'active' : ''}`}
                onClick={() => setSelectedPlatform(platform.id)}
              >
                <span className="platform-icon">{platform.icon}</span>
                <span className="platform-name">{platform.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Movies Grid */}
        <div className="movies-section">
          <div className="section-header">
            <h2 className="section-title pixel-text glow">
              {selectedPlatform === 'all' ? 'All Movies' : platforms.find(p => p.id === selectedPlatform)?.name}
            </h2>
            <span className="movies-count">{filteredMovies.length} movies found</span>
          </div>

          {filteredMovies.length > 0 ? (
            <div className="movies-grid">
              {filteredMovies.map((movie) => (
                <div key={movie.id} className="movie-watch-card card">
                  <div className="movie-poster-large">
                    {movie.poster}
                  </div>
                  
                  <div className="movie-details">
                    <div className="movie-header">
                      <h3 className="movie-title">{movie.title}</h3>
                      <div className="movie-rating-large">
                        <span className="rating-star">⭐</span>
                        <span className="rating-value">{movie.rating}</span>
                      </div>
                    </div>
                    
                    <div className="movie-meta-large">
                      <span className="movie-year">{movie.year}</span>
                      <span className="movie-genre-badge">{movie.genre}</span>
                    </div>
                    
                    <p className="movie-description">{movie.description}</p>
                    
                    <div className="platforms-availability">
                      <h4 className="availability-title">Available on:</h4>
                      <div className="platforms-list">
                        {movie.platforms.map((platform, index) => (
                          <div key={index} className={`platform-item ${platform.available ? 'available' : 'unavailable'}`}>
                            <span className="platform-name-small">{platform.name}</span>
                            {platform.available ? (
                              <div className="platform-actions">
                                <span className="platform-price">{platform.price}</span>
                                <button 
                                  className="btn btn-small btn-primary"
                                  onClick={() => handleWatchNow(platform.name)}
                                >
                                  Watch Now
                                </button>
                              </div>
                            ) : (
                              <span className="unavailable-text">Not Available</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-movies">
              <div className="no-movies-icon">📺</div>
              <h3>No movies found</h3>
              <p>Try adjusting your search or platform filter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WatchSites; 