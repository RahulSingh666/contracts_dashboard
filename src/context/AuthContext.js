import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('mock_jwt') || null);

  useEffect(() => {
    if (token) localStorage.setItem('mock_jwt', token);
    else localStorage.removeItem('mock_jwt');
  }, [token]);

  const login = (username, password) => {
    if (password === 'test123') {
      const t = 'mock-jwt-token';
      setToken(t);
      return { success: true };
    }
    return { success: false, message: 'Invalid password' };
  };

  const logout = () => {
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
