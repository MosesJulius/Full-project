// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/api.js';

const AuthContext = createContext();

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth state from localStorage
  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      if (token && userData) {
        setUser(JSON.parse(userData));
        console.log('✅ User restored from localStorage:', JSON.parse(userData).email);
      }
    } catch (err) {
      console.error('❌ Error restoring auth state:', err);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      console.log('🔐 Attempting login for:', email);
      
      if (!email || !password) {
        const msg = 'Email and password are required';
        console.error('❌', msg);
        setError(msg);
        return { success: false, error: msg };
      }
      
      console.log('📧 Sending login request to API...');
      const response = await authService.login({ email, password });
      console.log('📥 API Response received:', response.status, response.data);
      
      const { token, ...userData } = response.data;
      
      if (!token) {
        const msg = 'No token received from server';
        console.error('❌', msg);
        setError(msg);
        return { success: false, error: msg };
      }
      
      // Store token and user data
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      console.log('💾 Token and user data stored in localStorage');
      
      setUser(userData);
      console.log('✅ Login successful for:', email);
      
      return { success: true, user: userData };
    } catch (error) {
      console.error('❌ Login error details:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        url: error.config?.url,
      });
      
      const message = error.response?.data?.message || error.message || 'Login failed';
      console.error('❌ Login failed:', message);
      setError(message);
      return { 
        success: false, 
        error: message
      };
    }
  };

  const logout = async () => {
    try {
      console.log('🚪 Logging out...');
      
      // Call logout endpoint if available
      try {
        await authService.logout();
      } catch (err) {
        console.warn('⚠️ Logout API call failed:', err);
      }
      
      // Clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
      setError(null);
      
      console.log('✅ Logout successful');
      return { success: true };
    } catch (error) {
      console.error('❌ Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      setError(null);
      console.log('🔑 Changing password...');
      
      const response = await authService.changePassword({
        currentPassword,
        newPassword
      });
      
      console.log('✅ Password changed successfully');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Password change failed';
      console.error('❌ Password change failed:', message);
      setError(message);
      return { 
        success: false, 
        error: message
      };
    }
  };

  const forgotPassword = async (email) => {
    try {
      setError(null);
      console.log('🔔 Requesting password reset for:', email);
      await authService.forgotPassword(email);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Request failed';
      console.error('❌ Forgot password failed:', message);
      setError(message);
      return { success: false, error: message };
    }
  };

  const resetPassword = async (token, newPassword) => {
    try {
      setError(null);
      console.log('🔁 Resetting password...');
      await authService.resetPassword(token, newPassword);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Reset failed';
      console.error('❌ Reset password failed:', message);
      setError(message);
      return { success: false, error: message };
    }
  };

  const isAuthenticated = !!user;

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    changePassword,
    forgotPassword,
    resetPassword,
    loading,
    error,
    setError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, useAuth };