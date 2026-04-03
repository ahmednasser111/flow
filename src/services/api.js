import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (username, password) => {
    return api.post('/auth/login', { username, password });
  },
  
  getCurrentUser: (token) => {
    return api.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  
  refresh: (refreshToken) => {
    return api.post('/auth/refresh', { refreshToken });
  }
};

export const usersAPI = {
  getAll: (limit = 10, skip = 0) => {
    return api.get(`/users?limit=${limit}&skip=${skip}`);
  },
  
  getById: (id) => {
    return api.get(`/users/${id}`);
  },
  
  search: (query) => {
    return api.get(`/users/search?q=${query}`);
  },
  
  create: (userData) => {
    return api.post('/users/add', userData);
  },
  
  update: (id, userData) => {
    return api.put(`/users/${id}`, userData);
  },
  
  delete: (id) => {
    return api.delete(`/users/${id}`);
  }
};

export const postsAPI = {
  getAll: (limit = 10, skip = 0) => {
    return api.get(`/posts?limit=${limit}&skip=${skip}`);
  },
  
  getById: (id) => {
    return api.get(`/posts/${id}`);
  },
  
  search: (query) => {
    return api.get(`/posts/search?q=${query}`);
  },
  
  getByUser: (userId) => {
    return api.get(`/posts/user/${userId}`);
  },
  
  create: (postData) => {
    return api.post('/posts/add', postData);
  },
  
  update: (id, postData) => {
    return api.put(`/posts/${id}`, postData);
  },
  
  delete: (id) => {
    return api.delete(`/posts/${id}`);
  },
  
  getComments: (postId) => {
    return api.get(`/posts/${postId}/comments`);
  }
};

export default api;
