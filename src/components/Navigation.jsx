import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navigation.css";

const Navigation = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const navItems = [
    { path: "/home", label: "Home", icon: "🏠" },
    { path: "/suggestions", label: "Suggestions", icon: "🎬" },
    { path: "/new-releases", label: "New Releases", icon: "🆕" },
    { path: "/watch-sites", label: "Watch Sites", icon: "📺" },
  ];

  // Add admin link for admin users
  if (user.role === 'admin') {
    navItems.push({ path: "/admin", label: "Admin", icon: "🔧" });
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <span className="nav-logo">🎬</span>
          <span className="nav-title pixel-text">Movie Watchlist</span>
        </div>

        <div className="nav-right-section">
          <ul className="nav-menu">
            {navItems.map((item) => (
              <li key={item.path} className="nav-item">
                <Link
                  to={item.path}
                  className={`nav-link ${
                    location.pathname === item.path ? "active" : ""
                  }`}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
