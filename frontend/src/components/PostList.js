/**
 * PostList Component
 * Displays a list of blog posts
 */
import React from 'react';
import './PostList.css';

function PostList({ posts, onDelete }) {
  /**
   * Format date to readable string
   */
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="post-list">
      {posts.map((post) => (
        <article key={post.id} className="post-card">
          <div className="post-header">
            <h2 className="post-title">{post.title}</h2>
            <button 
              className="btn btn-danger"
              onClick={() => onDelete(post.id)}
              title="Delete post"
            >
              🗑️ Delete
            </button>
          </div>
          
          <div className="post-meta">
            <span className="post-author">✍️ {post.author}</span>
            <span className="post-date">📅 {formatDate(post.created_at)}</span>
          </div>
          
          <div className="post-content">
            <p>{post.content}</p>
          </div>
          
          {post.updated_at !== post.created_at && (
            <div className="post-updated">
              <small>Last updated: {formatDate(post.updated_at)}</small>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export default PostList;