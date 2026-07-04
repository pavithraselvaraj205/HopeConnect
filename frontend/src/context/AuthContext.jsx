import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('hopeconnect_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.success) {
        const userData = response.data;
        localStorage.setItem('hopeconnect_user', JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      }
      return { success: false, error: response.message };
    } catch (error) {
      return { success: false, error: error.message || 'Login failed' };
    }
  };

  const register = async (email, password, name, role) => {
    try {
      const response = await api.post('/auth/register', { email, password, name, role });
      if (response.success) {
        return { success: true };
      }
      return { success: false, error: response.message };
    } catch (error) {
      return { success: false, error: error.message || 'Registration failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('hopeconnect_user');
    setUser(null);
  };

  const updateProfileState = (name) => {
    if (user) {
      const updatedUser = { ...user, name };
      localStorage.setItem('hopeconnect_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfileState,
    isAdmin: user?.roles?.includes('ROLE_ADMIN'),
    isBeneficiary: user?.roles?.includes('ROLE_BENEFICIARY'),
    isSupporter: user?.roles?.includes('ROLE_SUPPORTER'),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
