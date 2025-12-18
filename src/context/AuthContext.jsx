import React, { createContext, useContext, useEffect, useState } from 'react';
import { registerRequest, loginRequest, meRequest } from '../services/authApi';
import apiClient from '../services/apiClient';

const AuthContext = createContext(null);

const STORAGE_KEY = 'news_curate_auth';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // helper: keep axios header + localStorage in sync
  const applyAuth = ({ user, token }) => {
    setUser(user || null);
    setToken(token || null);

    if (token) {
      apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
    } else {
      delete apiClient.defaults.headers.common.Authorization;
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  // On first load, restore from localStorage and verify token
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setInitializing(false);
      return;
    }

    const { user: storedUser, token: storedToken } = JSON.parse(stored);
    if (!storedToken) {
      setInitializing(false);
      return;
    }

    apiClient.defaults.headers.common.Authorization = `Bearer ${storedToken}`;

    meRequest()
      .then((res) => {
        applyAuth({ user: res.data.user, token: storedToken });
      })
      .catch(() => {
        applyAuth({ user: null, token: null });
      })
      .finally(() => {
        setInitializing(false);
      });
  }, []);

  const register = async (payload) => {
    const res = await registerRequest(payload);
    applyAuth({ user: res.data.user, token: res.data.token });
    return res.data;
  };

  const login = async (payload) => {
    const res = await loginRequest(payload);
    applyAuth({ user: res.data.user, token: res.data.token });
    return res.data;
  };

  const logout = () => {
    applyAuth({ user: null, token: null });
  };

  const value = {
    user,
    token,
    initializing,
    isAuthenticated: !!user,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => useContext(AuthContext);