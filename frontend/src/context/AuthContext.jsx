import React, { createContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('househunt_auth');
    return raw ? JSON.parse(raw).user : null;
  });

  useEffect(() => {
    const raw = localStorage.getItem('househunt_auth');
    if (raw) {
      const obj = JSON.parse(raw);
      api.defaults.headers.common['Authorization'] = `Bearer ${obj.token}`;
      setUser(obj.user);
    }
  }, []);

  const login = (token, user) => {
    localStorage.setItem('househunt_auth', JSON.stringify({ token, user }));
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem('househunt_auth');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export default AuthContext
