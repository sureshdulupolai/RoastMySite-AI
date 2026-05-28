// frontend/src/services/api/authApi.js

import api from './axios';
import { safeStorage } from '../../utils/localStorage';

export const authApi = {
  /**
   * Send local user login request to backend.
   * Stores the returned JWT in safe storage.
   */
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    const { token, user } = response.data;
    safeStorage.setItem('roastmysite_session', token);
    return { token, user };
  },

  /**
   * Send local registration request to backend.
   */
  register: async (name, email, password, role = "user", secretKey = null) => {
    const response = await api.post('/auth/register', { 
      name, 
      email, 
      password,
      role,
      secret_key: secretKey
    });
    const { token, user } = response.data;
    safeStorage.setItem('roastmysite_session', token);
    return { token, user };
  },

  /**
   * Send Google SSO credential token to backend.
   */
  googleLogin: async (credential, role = "user", secretKey = null) => {
    const response = await api.post('/auth/google-login', { 
      credential,
      role,
      secret_key: secretKey
    });
    const { token, user } = response.data;
    safeStorage.setItem('roastmysite_session', token);
    return { token, user };
  },

  /**
   * Recover current active session using stored JWT from local storage.
   */
  getCurrentUser: async () => {
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) return null;
    
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      // Clear expired or invalid tokens
      safeStorage.removeItem('roastmysite_session');
      return null;
    }
  },

  /**
   * Fetch public configurations such as the Google Client ID dynamically.
   */
  getAuthConfig: async () => {
    const response = await api.get('/auth/config');
    return response.data;
  },

  /**
   * Connect a Google account from the dashboard settings.
   */
  connectGoogleAccount: async (email, name, avatar) => {
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) throw new Error("Unauthorized");
    
    // For demo purposes, sync with our active user profile representation
    const user = await authApi.getCurrentUser();
    if (!user) throw new Error("User not found");
    
    user.connectedGoogleAccount = email;
    if (name) user.name = name;
    if (avatar) user.avatar = avatar;
    return user;
  },

  /**
   * Disconnect Google account.
   */
  disconnectGoogleAccount: async () => {
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) throw new Error("Unauthorized");
    
    const user = await authApi.getCurrentUser();
    if (!user) throw new Error("User not found");
    
    user.connectedGoogleAccount = null;
    return user;
  },

  /**
   * Update personal API Keys in the profile.
   */
  updateAiProviderKey: async (provider, apiKey) => {
    const user = await authApi.getCurrentUser();
    if (!user) throw new Error("User not found");
    
    // Save locally to keep the UI mockup keys intact without full database key columns
    const userKeys = safeStorage.getItem(`roastmysite_keys_${user.id}`) || {};
    userKeys[provider] = apiKey;
    safeStorage.setItem(`roastmysite_keys_${user.id}`, userKeys);
    
    return user;
  },

  /**
   * Choose model provider (e.g. Gemini, OpenAI, Platform credits).
   */
  selectAiSource: async (source) => {
    const user = await authApi.getCurrentUser();
    if (!user) throw new Error("User not found");
    
    safeStorage.setItem(`roastmysite_source_${user.id}`, source);
    return user;
  },

  /**
   * Refresh local credit updates from server database.
   */
  incrementUsage: async () => {
    // The server SQLite database decrements credits automatically.
    // Fetching /me will return the updated count.
    const user = await authApi.getCurrentUser();
    return user;
  }
};
