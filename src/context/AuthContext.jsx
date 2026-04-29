import { createContext, useContext, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sulavi_user')); } catch { return null; }
  });

  const login = async (email, password) => {
    try {
      const data = await api.post('/auth/login', { email, password });
      localStorage.setItem('sulavi_token', data.token);
      localStorage.setItem('sulavi_user', JSON.stringify(data.user));
      setUser(data.user);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  };

  const register = async (nome, email, password) => {
    try {
      const data = await api.post('/auth/register', { nome, email, password });
      localStorage.setItem('sulavi_token', data.token);
      localStorage.setItem('sulavi_user', JSON.stringify(data.user));
      setUser(data.user);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sulavi_token');
    localStorage.removeItem('sulavi_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
