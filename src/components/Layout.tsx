import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getAllTags } from '../utils/postUtils';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const tags = getAllTags().slice(0, 5); // Top 5 tags for navigation

  return (
    <div className="app-container">
      <header className="header">
        <nav className="navbar">
          <div className="nav-brand">
            <Link to="/" className="brand-link">
              <span className="brand-icon">📝</span>
              <span className="brand-text">Hope's Blog</span>
            </Link>
          </div>

          <div className="nav-main">
            <Link
              to="/"
              className={`nav-link ${
                location.pathname === '/' ? 'active' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/tags"
              className={`nav-link ${
                location.pathname.startsWith('/tag') ? 'active' : ''
              }`}
            >
              Tags
            </Link>
            <div className="nav-dropdown">
              <button className="nav-dropdown-toggle">Popular Topics</button>
              <div className="nav-dropdown-menu">
                {tags.map((tag) => (
                  <Link
                    key={tag.name}
                    to={`/tag/${encodeURIComponent(tag.name)}`}
                    className="dropdown-item"
                  >
                    <span className="dropdown-tag">{tag.name}</span>
                    <span className="dropdown-count">{tag.count}</span>
                  </Link>
                ))}
                <div className="dropdown-divider"></div>
                <Link to="/tags" className="dropdown-item dropdown-view-all">
                  View All Tags →
                </Link>
              </div>
            </div>
          </div>

          <div className="nav-actions">
            {location.pathname !== '/' && (
              <button
                onClick={() => navigate(-1)}
                className="nav-button btn-secondary"
              >
                ← Back
              </button>
            )}
            <Link to="/tags" className="nav-button btn-primary">
              Browse Tags
            </Link>
          </div>
        </nav>
      </header>

      <main className="main-content">{children}</main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Hope's Blog</h3>
            <p className="footer-description">
              A blog dedicated to React, TypeScript, and modern web development.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/tags">All Tags</Link>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Popular Tags</h4>
            <div className="footer-tags">
              {tags.map((tag) => (
                <Link
                  key={tag.name}
                  to={`/tag/${encodeURIComponent(tag.name)}`}
                  className="footer-tag"
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Hope's Blog</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
