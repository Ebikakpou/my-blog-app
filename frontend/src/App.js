/**
 * Main App Component
 * This is the root component that contains all other components
 */
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import PostList from './components/PostList';
import PostForm from './components/PostForm';

// API base URL - in production, you'd use environment variables
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/posts/';

function App() {
  // State management
  const [posts, setPosts] = useState([]);          // Store all posts
  const [loading, setLoading] = useState(true);    // Loading indicator
  const [error, setError] = useState(null);        // Error messages
  const [showForm, setShowForm] = useState(false); // Toggle form visibility

  /**
   * Fetch posts from the Django API
   * useEffect runs when component mounts (loads)
   */
  useEffect(() => {
    fetchPosts();
  }, []); // Empty array means run once on mount

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Make GET request to Django API
      const response = await axios.get(API_URL);
      
      console.log('Fetched posts:', response.data);
      setPosts(response.data);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load posts. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a new post
   */
  const createPost = async (postData) => {
    try {
      // Make POST request to Django API
      const response = await axios.post(API_URL, postData);
      
      console.log('Created post:', response.data);
      
      // Add new post to the beginning of the list
      setPosts([response.data, ...posts]);
      
      // Hide the form
      setShowForm(false);
      
      return { success: true };
    } catch (err) {
      console.error('Error creating post:', err);
      return { 
        success: false, 
        error: 'Failed to create post. Please try again.' 
      };
    }
  };

  /**
   * Delete a post
   */
  const deletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      // Make DELETE request to Django API
      await axios.delete(`${API_URL}${postId}/`);
      
      console.log('Deleted post:', postId);
      
      // Remove post from the list
      setPosts(posts.filter(post => post.id !== postId));
    } catch (err) {
      console.error('Error deleting post:', err);
      alert('Failed to delete post. Please try again.');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📝 My Personal Blog</h1>
        <p className="subtitle">Powered by React, Django & Docker</p>
      </header>

      <main className="App-main">
        {/* Button to toggle create post form */}
        <div className="actions">
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '❌ Cancel' : '✍️ Write New Post'}
          </button>
        </div>

        {/* Create Post Form */}
        {showForm && (
          <PostForm 
            onSubmit={createPost}
            onCancel={() => setShowForm(false)}
          />
        )}

        {/* Loading State */}
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading posts...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error">
            <p>⚠️ {error}</p>
            <button onClick={fetchPosts} className="btn btn-secondary">
              🔄 Try Again
            </button>
          </div>
        )}

        {/* Posts List */}
        {!loading && !error && (
          <PostList 
            posts={posts}
            onDelete={deletePost}
          />
        )}

        {/* Empty State */}
        {!loading && !error && posts.length === 0 && (
          <div className="empty-state">
            <h2>📭 No posts yet</h2>
            <p>Be the first to write something!</p>
            <button 
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              Create Your First Post
            </button>
          </div>
        )}
      </main>

      <footer className="App-footer">
        <p>Built with ❤️ using React, Django, PostgreSQL & Docker</p>
        <p className="tech-stack">
          <span>⚛️ React</span>
          <span>🐍 Django</span>
          <span>🐘 PostgreSQL</span>
          <span>🐳 Docker</span>
        </p>
      </footer>
    </div>
  );
}

export default App;