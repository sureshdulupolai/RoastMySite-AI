import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api/authApi';
import { useToast } from './ToastContext';
import { safeStorage } from '../utils/localStorage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  // Load user session on boot
  useEffect(() => {
    async function loadSession() {
      try {
        const currentUser = await authApi.getCurrentUser();
        if (currentUser) {
          setUser(currentUser);
        }
      } catch (error) {
        console.error("Session recovery failed:", error);
      } finally {
        setLoading(false);
      }
    }
    loadSession();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await authApi.login(email, password);
      setUser(result.user);
      showToast(`Welcome back, ${result.user.name}!`, 'success');
      return result.user;
    } catch (error) {
      showToast(error.message || "Login failed", 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const result = await authApi.register(name, email, password);
      setUser(result.user);
      showToast("Account created successfully!", 'success');
      return result.user;
    } catch (error) {
      showToast(error.message || "Registration failed", 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (googleAccount) => {
    setLoading(true);
    try {
      // Check if user already exists with this google email in local list
      const users = safeStorage.getItem('roastmysite_users') || [];
      let activeUser = users.find(u => u.email === googleAccount.email || u.connectedGoogleAccount === googleAccount.email);
      
      if (!activeUser) {
        // Create new account on the fly
        const result = await authApi.register(googleAccount.name, googleAccount.email, "google-oauth-pass");
        activeUser = result.user;
      }
      
      // Link the account explicitly
      const updatedUser = await authApi.connectGoogleAccount(googleAccount.email, googleAccount.name, googleAccount.avatar);
      setUser(updatedUser);
      
      // Update token session
      const token = safeStorage.getItem('roastmysite_session');
      if (!token) {
        const mockToken = btoa(JSON.stringify({ id: updatedUser.id, email: updatedUser.email, role: updatedUser.role }));
        safeStorage.setItem('roastmysite_session', `header.${mockToken}.signature`);
      }

      showToast(`Connected successfully as ${googleAccount.email}!`, 'success');
      return updatedUser;
    } catch (error) {
      showToast("Google connection failed", 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    safeStorage.removeItem('roastmysite_session');
    setUser(null);
    showToast("Logged out successfully", 'info');
  };

  const connectGoogle = async (email, name, avatar) => {
    try {
      const updatedUser = await authApi.connectGoogleAccount(email, name, avatar);
      setUser(updatedUser);
      showToast("Google account connected successfully!", 'success');
    } catch (error) {
      showToast(error.message || "Google connection failed", 'error');
    }
  };

  const disconnectGoogle = async () => {
    try {
      const updatedUser = await authApi.disconnectGoogleAccount();
      setUser(updatedUser);
      showToast("Google account disconnected.", 'info');
    } catch (error) {
      showToast(error.message || "Google disconnection failed", 'error');
    }
  };

  const saveAiKey = async (provider, apiKey) => {
    try {
      const updatedUser = await authApi.updateAiProviderKey(provider, apiKey);
      setUser(updatedUser);
      if (apiKey.trim()) {
        showToast(`${provider.toUpperCase()} API key saved. Connected successfully!`, 'success');
      } else {
        showToast(`${provider.toUpperCase()} API key removed.`, 'info');
      }
    } catch (error) {
      showToast(error.message || "Failed to update API key", 'error');
    }
  };

  const selectAiSource = async (source) => {
    try {
      const updatedUser = await authApi.selectAiSource(source);
      setUser(updatedUser);
      showToast(`Switched active AI source to: ${source.toUpperCase()}`, 'success');
    } catch (error) {
      showToast(error.message || "Failed to switch AI source", 'error');
    }
  };

  const incrementUsage = async () => {
    try {
      const updatedUser = await authApi.incrementUsage();
      if (updatedUser) {
        setUser(updatedUser);
      }
    } catch (error) {
      console.error("Failed to increment credit usage:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        loginWithGoogle,
        logout,
        connectGoogle,
        disconnectGoogle,
        saveAiKey,
        selectAiSource,
        incrementUsage
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
