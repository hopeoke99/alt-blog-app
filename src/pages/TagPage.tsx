import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { format } from 'date-fns';
import type { BlogPost } from '../types/blog';
import { getPostsByTag, getAllTags } from '../utils/postUtils';

const TagPage: React.FC = () => {
  const { tagName } = useParams<{ tagName: string }>();
  const decodedTagName = decodeURIComponent(tagName || '');

  const posts = getPostsByTag(decodedTagName);
  const allTags = getAllTags();

  if (!tagName || posts.length === 0) {
    return (
      <div className="tag-page">
        <div className="tag-header">
          <h1 className="tag-title">Tag Not Found</h1>
          <p className="tag-description">
            No posts found with the tag: <strong>{decodedTagName}</strong>
          </p>
        </div>

        <div className="all-tags-section">
          <h2 className="section-title">All Tags</h2>
          <div className="tags-cloud">
            {allTags.map((tag) => (
              <Link
                key={tag.name}
                to={`/tag/${encodeURIComponent(tag.name)}`}
                className={`tag-link ${
                  tag.count > 3
                    ? 'tag-large'
                    : tag.count > 1
                    ? 'tag-medium'
                    : 'tag-small'
                }`}
              >
                {tag.name} ({tag.count})
              </Link>
            ))}
          </div>
        </div>

        <div className="back-section">
          <Link to="/" className="btn btn-primary">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="tag-page">
      <div className="tag-header">
        <div className="tag-badge">
          <span className="tag-icon">🏷️</span>
          <span className="tag-name">{decodedTagName}</span>
        </div>
        <h1 className="tag-title">Posts tagged with "{decodedTagName}"</h1>
        <p className="tag-description">
          Showing {posts.length} post{posts.length !== 1 ? 's' : ''} about{' '}
          {decodedTagName.toLowerCase()}
        </p>
      </div>

      <div className="posts-section">
        <div className="posts-grid">
          {posts.map((post: BlogPost) => (
            <article key={post.id} className="blog-card">
              <div className="card-header">
                <div className="card-tags">
                  {post.tags.slice(0, 3).map((tag) => (
                    <Link
                      key={tag}
                      to={`/tag/${encodeURIComponent(tag)}`}
                      className={`tag ${
                        tag === decodedTagName ? 'tag-current' : ''
                      }`}
                    >
                      {tag}
                    </Link>
                  ))}
                  {post.tags.length > 3 && (
                    <span className="tag-more">+{post.tags.length - 3}</span>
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

      <div className="related-tags-section">
        <h3 className="section-title">Explore Related Tags</h3>
        <div className="tags-cloud">
          {allTags
            .filter(
              (tag) =>
                tag.name !== decodedTagName &&
                posts.some((post) => post.tags.includes(tag.name))
            )
            .slice(0, 10)
            .map((tag) => (
              <Link
                key={tag.name}
                to={`/tag/${encodeURIComponent(tag.name)}`}
                className="tag-link"
              >
                {tag.name} ({tag.count})
              </Link>
            ))}
        </div>
      </div>

      <div className="navigation-section">
        <Link to="/" className="btn btn-secondary">
          ← Back to Home
        </Link>
        <Link to="/tags" className="btn btn-primary">
          Browse All Tags
        </Link>
      </div>
    </div>
  );
};

export default TagPage;
