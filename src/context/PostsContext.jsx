import { createContext, useContext, useState, useEffect } from 'react';
import { postsAPI } from '../services/api';

const PostsContext = createContext();

export const usePosts = () => {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
};

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newPosts, setNewPosts] = useState(() => {
    // Load new posts from localStorage on initial load
    const saved = localStorage.getItem('newPosts');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync newPosts with localStorage
  useEffect(() => {
    localStorage.setItem('newPosts', JSON.stringify(newPosts));
  }, [newPosts]);

  // Fetch posts from API and combine with new posts
  const fetchPosts = async (limit = 10, skip = 0, searchTerm = '') => {
    try {
      setLoading(true);
      setError('');
      
      let response;
      if (searchTerm) {
        response = await postsAPI.search(searchTerm);
      } else {
        response = await postsAPI.getAll(limit, skip);
      }
      
      // Combine API posts with new posts, with new posts first
      let allPosts = [...newPosts, ...response.data.posts];
      
      // Remove duplicates (in case API returns the same posts)
      const uniquePosts = allPosts.filter((post, index, self) =>
        index === self.findIndex((p) => p.id === post.id)
      );
      
      setPosts(uniquePosts);
      return {
        posts: uniquePosts,
        total: response.data.total + newPosts.length,
        limit: response.data.limit,
        skip: response.data.skip
      };
    } catch (err) {
      setError('Failed to fetch posts. Please try again.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Get a single post (checks localStorage first, then API)
  const getPostById = async (id) => {
    // First check if it's a new post in localStorage
    const localPost = newPosts.find(post => post.id === parseInt(id));
    
    if (localPost) {
      return {
        data: localPost,
        isLocal: true,
        comments: [
          {
            id: 1,
            body: "This is a sample comment for a newly created post.",
            user: { id: 1, username: "SampleUser" }
          }
        ]
      };
    }
    
    // Fetch from API
    const [postResponse, commentsResponse] = await Promise.all([
      postsAPI.getById(id),
      postsAPI.getComments(id)
    ]);
    
    return {
      data: postResponse.data,
      isLocal: false,
      comments: commentsResponse.data.comments
    };
  };

  // Create a new post
  const createPost = async (postData) => {
    try {
      const response = await postsAPI.create(postData);
      const newPost = response.data;
      
      // Add to new posts state
      setNewPosts(prev => [newPost, ...prev]);
      
      return newPost;
    } catch (err) {
      setError('Failed to create post. Please try again.');
      throw err;
    }
  };

  // Update a post
  const updatePost = async (id, postData) => {
    try {
      // Check if it's a new post
      const localPostIndex = newPosts.findIndex(post => post.id === parseInt(id));
      
      if (localPostIndex !== -1) {
        // Update in localStorage posts
        const updatedNewPosts = [...newPosts];
        updatedNewPosts[localPostIndex] = { ...updatedNewPosts[localPostIndex], ...postData };
        setNewPosts(updatedNewPosts);
        return updatedNewPosts[localPostIndex];
      } else {
        // Update via API
        const response = await postsAPI.update(id, postData);
        return response.data;
      }
    } catch (err) {
      setError('Failed to update post. Please try again.');
      throw err;
    }
  };

  // Delete a post
  const deletePost = async (id) => {
    try {
      // Check if it's a new post
      const localPostIndex = newPosts.findIndex(post => post.id === id);
      
      if (localPostIndex !== -1) {
        // Remove from localStorage posts
        setNewPosts(prev => prev.filter(post => post.id !== id));
      } else {
        // Delete from API
        await postsAPI.delete(id);
      }
      
      // Update posts state
      setPosts(prev => prev.filter(post => post.id !== id));
    } catch (err) {
      setError('Failed to delete post. Please try again.');
      throw err;
    }
  };

  // Clear all new posts (for testing/reset)
  const clearNewPosts = () => {
    setNewPosts([]);
    localStorage.removeItem('newPosts');
  };

  const value = {
    posts,
    loading,
    error,
    newPosts,
    fetchPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    clearNewPosts
  };

  return (
    <PostsContext.Provider value={value}>
      {children}
    </PostsContext.Provider>
  );
};

export default PostsContext;
