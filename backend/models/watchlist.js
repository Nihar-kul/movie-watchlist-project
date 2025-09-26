const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Watchlist = sequelize.define('Watchlist', {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    movieId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    movieData: {
      type: DataTypes.JSON,
      allowNull: false
    }
  });
  return Watchlist;
}; 