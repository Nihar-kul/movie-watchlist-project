import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import Home from './components/Home.jsx';
import Suggestions from './components/Suggestions.jsx';
import NewReleases from './components/NewReleases.jsx';
import WatchSites from './components/WatchSites.jsx';
import Navigation from './components/Navigation.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [user, setUser] = React.useState(null);
  const location = useLocation();

  React.useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Only show logout button if not on login or signup page
  const showLogout = !['/login', '/signup'].includes(location.pathname);

  return (
    <div className="App">
      {showLogout && (
        <button className="global-logout-btn" onClick={handleLogout}>
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Logout</span>
        </button>
      )}
      {isAuthenticated && <Navigation />}
      <Routes>
        <Route 
          path="/login" 
          element={
            !isAuthenticated ? (
              <Login onLogin={handleLogin} />
            ) : (
              <Navigate to="/home" replace />
            )
          } 
        />
        <Route 
          path="/signup" 
          element={
            !isAuthenticated ? (
              <Signup onSignup={handleLogin} />
            ) : (
              <Navigate to="/home" replace />
            )
          } 
        />
        <Route 
          path="/home" 
          element={
            isAuthenticated ? (
              <Home />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
        <Route 
          path="/suggestions" 
          element={
            isAuthenticated ? (
              <Suggestions />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
        <Route 
          path="/new-releases" 
          element={
            isAuthenticated ? (
              <NewReleases />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
        <Route 
          path="/watch-sites" 
          element={
            isAuthenticated ? (
              <WatchSites />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
        <Route 
          path="/admin" 
          element={
            isAuthenticated && user?.role === 'admin' ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
        <Route 
          path="/" 
          element={<Navigate to="/login" replace />}
        />
        <Route 
          path="*" 
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </div>
  );
}

// Wrap App in Router to use useLocation
function AppWithRouter() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWithRouter; 