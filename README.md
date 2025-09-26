# Movie Watchlist Application

A modern, responsive React application for managing your movie watchlist with a beautiful black and purple theme featuring pixel-style typography.

## 🎬 Features

### 6 Main Modules:

1. **Login Page** - Secure authentication with form validation
2. **Signup Page** - User registration with comprehensive validation
3. **Home Page** - Dashboard with watchlist overview and quick actions
4. **Suggestions Page** - Browse movies by categories with search functionality
5. **New Releases Page** - Latest and upcoming movies with status filters
6. **Watch Sites Page** - Find where to stream movies across platforms

## 🎨 Design Features

- **Black & Purple Theme** - Modern dark theme with purple accents
- **Pixel-Style Typography** - Using Orbitron font for a gaming aesthetic
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Smooth Animations** - Hover effects and transitions throughout
- **Professional UI** - Clean, modern interface with excellent UX

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd movie-watchlist-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📱 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Login.jsx          # Authentication login component
│   ├── Signup.jsx         # User registration component
│   ├── Home.jsx           # Dashboard home page
│   ├── Suggestions.jsx    # Movie browsing and categories
│   ├── NewReleases.jsx    # Latest movie releases
│   ├── WatchSites.jsx     # Streaming platform finder
│   ├── Navigation.jsx     # Main navigation component
│   ├── Auth.css           # Authentication styling
│   ├── Home.css           # Home page styling
│   ├── Suggestions.css    # Suggestions page styling
│   ├── NewReleases.css    # New releases styling
│   ├── WatchSites.css     # Watch sites styling
│   └── Navigation.css     # Navigation styling
├── App.js                 # Main application component
├── App.css                # App-specific styles
├── index.js               # Application entry point
└── index.css              # Global styles and theme
```

## 🎯 Key Features

### Authentication
- Secure login/signup forms
- Form validation with error messages
- Loading states and user feedback
- Protected routes

### Movie Management
- Add movies to watchlist
- Browse by categories (Action, Comedy, Drama, etc.)
- Search functionality
- Movie ratings and descriptions

### Streaming Integration
- Find movies across multiple platforms
- Platform availability indicators
- Pricing information
- Direct links to streaming services

### User Experience
- Responsive navigation
- Smooth page transitions
- Interactive hover effects
- Loading animations

## 🎨 Theme Details

### Colors
- **Primary Purple**: `#8b5cf6`
- **Secondary Purple**: `#a855f7`
- **Dark Purple**: `#7c3aed`
- **Background**: Dark gradient from `#0a0a0a` to `#16213e`
- **Cards**: Semi-transparent with blur effects

### Typography
- **Font Family**: Orbitron (Google Fonts)
- **Style**: Monospace with pixel-like appearance
- **Weights**: 400, 700, 900

### Animations
- Fade-in effects on page load
- Hover transformations
- Glow effects on interactive elements
- Smooth transitions

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full feature set with multi-column layouts
- **Tablet**: Adapted layouts with touch-friendly interactions
- **Mobile**: Single-column layouts with optimized spacing

## 🔧 Customization

### Adding New Movies
Edit the movie data arrays in the respective components:
- `Suggestions.jsx` - for movie suggestions
- `NewReleases.jsx` - for new releases
- `WatchSites.jsx` - for streaming availability

### Styling
All styles are modular and can be easily customized:
- Global theme in `src/index.css`
- Component-specific styles in individual CSS files
- Purple theme colors can be adjusted throughout

## 🚀 Deployment

To build for production:

```bash
npm run build
```

The build folder will contain the optimized production files ready for deployment.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support or questions, please open an issue in the repository.

---

**Built with React, CSS3, and lots of ❤️** 