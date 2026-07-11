import axios from 'axios';
import { useAuthStore } from '@/store/auth-store';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // TODO: Implement refresh token logic
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

// API endpoints
export const authApi = {
  register: (data: { email: string; password: string; username: string; name: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  refresh: () => api.post('/auth/refresh'),
};

export const feedApi = {
  getFeed: (params: { page?: number; limit?: number }) =>
    api.get('/feed', { params }),
  getUserFeed: (userId: string, params: { page?: number; limit?: number }) =>
    api.get(`/feed/${userId}`, { params }),
  createPost: (data: { content: string; media?: string[]; visibility?: string }) =>
    api.post('/posts', data),
  likePost: (postId: string) => api.post(`/posts/${postId}/like`),
  unlikePost: (postId: string) => api.delete(`/posts/${postId}/like`),
  commentOnPost: (postId: string, data: { content: string }) =>
    api.post(`/posts/${postId}/comments`, data),
  deletePost: (postId: string) => api.delete(`/posts/${postId}`),
};

export const userApi = {
  getUser: (id: string) => api.get(`/users/${id}`),
  updateUser: (id: string, data: Partial<any>) => api.put(`/users/${id}`, data),
  followUser: (id: string) => api.post(`/users/${id}/follow`),
  unfollowUser: (id: string) => api.delete(`/users/${id}/follow`),
  searchUsers: (query: string) => api.get('/users/search', { params: { q: query } }),
  getFollowers: (id: string) => api.get(`/users/${id}/followers`),
  getFollowing: (id: string) => api.get(`/users/${id}/following`),
};

export const messagingApi = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (conversationId: string, params?: { page?: number }) =>
    api.get(`/messages/conversations/${conversationId}`, { params }),
  sendMessage: (conversationId: string, data: { content: string; type?: string }) =>
    api.post(`/messages/conversations/${conversationId}`, data),
  createConversation: (data: { participantIds: string[]; name?: string }) =>
    api.post('/messages/conversations', data),
};

export const mediaApi = {
  upload: (file: File, onProgress?: (progress: number) => void) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          onProgress(Math.round((progressEvent.loaded * 100) / progressEvent.total));
        }
      },
    });
  },
};

export const aiApi = {
  generateCaption: (data: { imageUrl?: string; context?: string }) =>
    api.post('/ai/generate-caption', data),
  translate: (data: { text: string; targetLanguage: string }) =>
    api.post('/ai/translate', data),
  summarize: (data: { text: string }) => api.post('/ai/summarize', data),
  chat: (data: { message: string; history?: any[] }) => api.post('/ai/chat', data),
};

export default api;
