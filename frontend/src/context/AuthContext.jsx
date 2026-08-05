import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize Auth state from localStorage & fetch fresh profile on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('wellsync_token');
      if (token) {
        try {
          const res = await authService.getMe();
          if (res.data.success) {
            setUser(res.data.user);
            localStorage.setItem('wellsync_user', JSON.stringify(res.data.user));
          }
        } catch (err) {
          console.error('Failed to verify stored token:', err);
          localStorage.removeItem('wellsync_token');
          localStorage.removeItem('wellsync_user');
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // Register Handler
  const register = async (name, email, password, gender = 'female') => {
    setError(null);
    try {
      const res = await authService.register({ name, email, password, gender });
      const { token, user: userData } = res.data;

      
      localStorage.setItem('wellsync_token', token);
      localStorage.setItem('wellsync_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      setError(msg);
      return { success: false, message: msg };
    }
  };

  // Login Handler
  const login = async (email, password) => {
    setError(null);
    try {
      const res = await authService.login({ email, password });
      const { token, user: userData } = res.data;

      localStorage.setItem('wellsync_token', token);
      localStorage.setItem('wellsync_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      setError(msg);
      return { success: false, message: msg };
    }
  };

  // Logout Handler
  const logout = () => {
    localStorage.removeItem('wellsync_token');
    localStorage.removeItem('wellsync_user');
    setUser(null);
  };

  // Update Profile Handler
  const updateProfile = async (profileData) => {
    setError(null);
    try {
      const res = await authService.updateProfile(profileData);
      const { token, user: updatedUser } = res.data;

      if (token) {
        localStorage.setItem('wellsync_token', token);
      }
      localStorage.setItem('wellsync_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Profile update failed';
      setError(msg);
      return { success: false, message: msg };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        register,
        login,
        logout,
        updateProfile,
        setError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook to easily consume AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
