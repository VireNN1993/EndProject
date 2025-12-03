import React, { createContext, useState, useEffect, useRef } from 'react';
import { authAPI } from '../services/api';
import { startActivityMonitor, stopActivityMonitor } from '../utils/autoLogout';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const activityMonitorRef = useRef(null);

  const handleAutoLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login';
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
      authAPI.getMe()
        .then((res) => {
          if (res.data.success) {
            setUser(res.data.data);
            localStorage.setItem('user', JSON.stringify(res.data.data));
            
            // Start auto-logout monitor after successful login
            if (activityMonitorRef.current) {
              stopActivityMonitor();
            }
            activityMonitorRef.current = startActivityMonitor(() => {
              handleAutoLogout();
            });
          }
        })
        .catch(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }

    // Cleanup on unmount
    return () => {
      if (activityMonitorRef.current) {
        stopActivityMonitor();
      }
    };
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    
    // Start auto-logout monitor
    if (activityMonitorRef.current) {
      stopActivityMonitor();
    }
    activityMonitorRef.current = startActivityMonitor(() => {
      handleAutoLogout();
    });
  };

  const logout = () => {
    // Stop activity monitor
    if (activityMonitorRef.current) {
      stopActivityMonitor();
      activityMonitorRef.current = null;
    }
    
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const isAdmin = () => {
    return user?.role === 'admin';
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAdmin,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

