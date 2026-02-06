import React from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import type { BlogPost } from '../types/blog';
import { getAllTags } from '../utils/postUtils';

interface HomePageProps {
  posts: BlogPost[];
}

const HomePage: React.FC<HomePageProps> = ({ posts }) => {
  const tags = getAllTags();
  const popularTags = tags.slice(0, 12); // Show top 12 tags

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Hope's Blog</h1>
          <p className="hero-subtitle">
            Join me to explore a diary of my secret world
          </p>
          <div className="hero-actions">
            <Link to="/tags" className="btn btn-primary">
              Browse All Tags
            </Link>
            <a href="#featured-posts" className="btn btn-secondary">
              View Latest Posts
            </a>
          </div>
        </div>
      </div>

      <div className="content-container">
        {/* Popular Tags Section */}
        <div className="tags-section">
          <div className="section-header">
            <h2 className="section-title">Popular Topics</h2>
            <p className="section-subtitle">Explore posts by tag</p>
          </div>

          <div className="tags-cloud">
            {popularTags.map((tag) => (
              <Link
                key={tag.name}
                to={`/tag/${encodeURIComponent(tag.name)}`}
                className={`tag-cloud-item ${
                  tag.count >= 3 ? 'tag-popular' : ''
                }`}
              >
                <span className="tag-name">{tag.name}</span>
                <span className="tag-count">{tag.count}</span>
              </Link>
            ))}
            <Link to="/tags" className="tag-cloud-item tag-view-all">
              View All Tags →
            </Link>
          </div>
        </div>

        {/* Featured Posts Section */}
        <div id="featured-posts" className="blog-list-section">
          <div className="section-header">
            <h2 className="section-title">Latest Posts</h2>
            <p className="section-subtitle">
              Dive into React concepts, best practices, and tutorials
            </p>
          </div>

          <div className="posts-grid">
            {posts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="card-header">
                  <div className="card-tags">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Link
                        key={tag}
                        to={`/tag/${encodeURIComponent(tag)}`}
                        className="tag"
                      >
                        {tag}
                      </Link>
                    ))}
                    {post.tags.length > 2 && (
                      <span className="tag-more">+{post.tags.length - 2}</span>
                    )}
                  </div>
                  <h3 className="card-title">
                    <Link to={`/blog/${post.id}`} className="post-link">
                      {post.title}
                    </Link>
                  </h3>
                </div>

                <div className="card-body">
                  <p className="post-excerpt">{post.excerpt}</p>
                </div>

                <div className="card-footer">
                  <div className="post-meta">
                    <div className="author-info">
                      <span className="author-name">{post.author}</span>
                      <span className="post-date">
                        {format(new Date(post.date), 'MMMM dd, yyyy')}
                      </span>
                    </div>
                    <Link to={`/blog/${post.id}`} className="read-more-btn">
                      Read Article →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div className="stat-content">
                <h3 className="stat-number">{posts.length}</h3>
                <p className="stat-label">Total Articles</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🏷️</div>
              <div className="stat-content">
                <h3 className="stat-number">{tags.length}</h3>
                <p className="stat-label">Unique Tags</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h3 className="stat-number">
                  {Array.from(new Set(posts.map((p) => p.author))).length}
                </h3>
                <p className="stat-label">Authors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
