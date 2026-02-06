import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { blogPosts } from '../data/blogPosts';
import type { BlogPost } from '../types/blog';

const BlogDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const post: BlogPost | undefined = blogPosts.find((post) => post.id === id);

  if (!post) {
    return (
      <div className="not-found-container">
        <div className="not-found-content">
          <h1 className="error-code">404</h1>
          <h2 className="error-title">Post Not Found</h2>
          <p className="error-message">
            The blog post you're looking for doesn't exist or has been moved.
          </p>
          <div className="error-actions">
            <button onClick={() => navigate(-1)} className="btn btn-secondary">
              ← Go Back
            </button>
            <Link to="/" className="btn btn-primary">
              Browse All Posts
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const getRelatedPosts = (currentPostId: string): BlogPost[] => {
    return blogPosts.filter((post) => post.id !== currentPostId).slice(0, 2);
  };

  const relatedPosts = getRelatedPosts(post.id);

  return (
    <div className="blog-detail-page">
      <article className="blog-article">
        <header className="article-header">
          <nav className="breadcrumb">
            <Link to="/" className="breadcrumb-link">
              Home
            </Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Article</span>
          </nav>

          <h1 className="article-title">{post.title}</h1>

          <div className="article-meta">
            <div className="author-section">
              <div className="author-avatar">{post.author.charAt(0)}</div>
              <div className="author-details">
                <span className="author-name">{post.author}</span>
                <span className="publish-date">
                  Published on {format(new Date(post.date), 'MMMM dd, yyyy')}
                </span>
              </div>
            </div>

            <div className="article-actions">
              <button onClick={() => window.print()} className="action-btn">
                Print
              </button>
              <button
                onClick={() => window.location.reload()}
                className="action-btn"
              >
                Refresh
              </button>
            </div>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="article-tags-section">
              <h3 className="tags-title">Tags</h3>
              <div className="article-tags">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/tag/${encodeURIComponent(tag)}`}
                    className="article-tag"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </header>

        <div className="article-content">
          <div className="content-wrapper">
            {post.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="content-subtitle">
                    {paragraph.substring(3)}
                  </h2>
                );
              }

              if (paragraph.startsWith('```')) {
                const codeContent = paragraph
                  .split('\n')
                  .slice(1, -1)
                  .join('\n');
                return (
                  <pre key={index} className="code-block">
                    <code>{codeContent}</code>
                  </pre>
                );
              }

              return (
                <p key={index} className="content-paragraph">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>

        <footer className="article-footer">
          <div className="navigation-actions">
            <button
              onClick={() => navigate(-1)}
              className="nav-btn btn-secondary"
            >
              ← Previous Page
            </button>
            <Link to="/" className="nav-btn btn-primary">
              Back to Home
            </Link>
          </div>

          {relatedPosts.length > 0 && (
            <div className="related-posts">
              <h3 className="related-title">Related Articles</h3>
              <div className="related-grid">
                {relatedPosts.map((relatedPost) => (
                  <div key={relatedPost.id} className="related-card">
                    <h4 className="related-card-title">
                      <Link to={`/blog/${relatedPost.id}`}>
                        {relatedPost.title}
                      </Link>
                    </h4>
                    <p className="related-card-excerpt">
                      {relatedPost.excerpt.substring(0, 100)}...
                    </p>
                    <Link
                      to={`/blog/${relatedPost.id}`}
                      className="related-card-link"
                    >
                      Read more →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </footer>
      </article>
    </div>
  );
};

export default BlogDetailPage;
