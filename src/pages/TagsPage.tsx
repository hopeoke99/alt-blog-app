import React from 'react';
import { Link } from 'react-router-dom';
import { getAllTags } from '../utils/postUtils';

const TagsPage: React.FC = () => {
  const tags = getAllTags();
  const popularTags = tags.filter((tag) => tag.count >= 2);
  const allOtherTags = tags.filter((tag) => tag.count === 1);

  const getTagSizeClass = (count: number): string => {
    if (count >= 5) return 'tag-xxl';
    if (count >= 3) return 'tag-xl';
    if (count >= 2) return 'tag-lg';
    return 'tag-md';
  };

  return (
    <div className="tags-page">
      <div className="tags-header">
        <h1 className="page-title">All Tags</h1>
        <p className="page-description">
          Browse all {tags.length} tags used in our blog posts. Click on any tag
          to see related articles.
        </p>
        <div className="tags-stats">
          <div className="stat-item">
            <span className="stat-number">{tags.length}</span>
            <span className="stat-label">Total Tags</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{popularTags.length}</span>
            <span className="stat-label">Popular Tags</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {tags.reduce((sum, tag) => sum + tag.count, 0)}
            </span>
            <span className="stat-label">Tag Uses</span>
          </div>
        </div>
      </div>

      {popularTags.length > 0 && (
        <div className="popular-tags-section">
          <h2 className="section-title">
            <span className="title-icon">🔥</span>
            Popular Tags
          </h2>
          <p className="section-description">
            Most frequently used tags across all posts
          </p>
          <div className="tags-cloud popular-cloud">
            {popularTags.map((tag) => (
              <Link
                key={tag.name}
                to={`/tag/${encodeURIComponent(tag.name)}`}
                className={`tag-link ${getTagSizeClass(tag.count)}`}
              >
                <span className="tag-text">{tag.name}</span>
                <span className="tag-count">{tag.count}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {allOtherTags.length > 0 && (
        <div className="all-tags-section">
          <h2 className="section-title">
            <span className="title-icon">🏷️</span>
            All Tags
          </h2>
          <p className="section-description">Browse all tags alphabetically</p>
          <div className="tags-alphabetical">
            {allOtherTags.map((tag) => (
              <Link
                key={tag.name}
                to={`/tag/${encodeURIComponent(tag.name)}`}
                className="tag-link-alphabetical"
              >
                {tag.name} <span className="tag-count-badge">{tag.count}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="tags-info-section">
        <h3 className="info-title">About Tags</h3>
        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">📚</div>
            <h4>Organized Content</h4>
            <p>
              Tags help organize content and make it easier to find related
              articles on specific topics.
            </p>
          </div>
          <div className="info-card">
            <div className="info-icon">🔍</div>
            <h4>Easy Discovery</h4>
            <p>
              Discover new content by exploring tags that interest you. Each tag
              shows all related posts.
            </p>
          </div>
          <div className="info-card">
            <div className="info-icon">📈</div>
            <h4>Trending Topics</h4>
            <p>
              Popular tags show trending topics and frequently discussed
              subjects in our community.
            </p>
          </div>
        </div>
      </div>

      <div className="navigation-section">
        <Link to="/" className="btn btn-primary">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default TagsPage;
