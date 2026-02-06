import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { blogPosts } from '../App';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  const suggestedPosts = blogPosts.slice(0, 3);

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="error-graphic">
          <div className="error-code">404</div>
          <div className="error-illustration">
            <div className="book"></div>
            <div className="magnifying-glass"></div>
          </div>
        </div>

        <div className="error-info">
          <h1 className="error-title">Page Not Found</h1>
          <p className="error-description">
            Oops! The page you're looking for seems to have wandered off into
            the digital void. It might have been moved, deleted, or perhaps
            never existed.
          </p>

          <div className="error-suggestions">
            <h3 className="suggestions-title">Maybe you were looking for:</h3>
            <div className="suggested-posts">
              {suggestedPosts.map((post) => (
                <div key={post.id} className="suggested-post">
                  <Link to={`/blog/${post.id}`} className="suggested-post-link">
                    {post.title}
                  </Link>
                  <p className="suggested-post-excerpt">{post.excerpt}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="error-actions">
            <div className="action-group">
              <button
                onClick={() => navigate(-1)}
                className="action-btn btn-secondary"
              >
                ← Go Back
              </button>
              <button
                onClick={() => window.location.reload()}
                className="action-btn btn-secondary"
              >
                ↻ Refresh Page
              </button>
            </div>

            <div className="action-group">
              <Link to="/" className="action-btn btn-primary">
                🏠 Go to Homepage
              </Link>
              <a
                href="https://reactrouter.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn btn-outline"
              >
                📚 React Router Docs
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
