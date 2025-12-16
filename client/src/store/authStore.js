import { create } from 'zustand';
import { login as apiLogin, me as apiMe, logout as apiLogout } from '../api/auth.js';

const useAuthStore = create((set, get) => ({
  token: localStorage.getItem('token') || null,
  user: JSON.parse(localStorage.getItem('user') || 'null'),

  setAuth: ({ token, user }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    set({ token, user });
  },

  clearAuth: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ token: null, user: null });
  },

  login: async (email, password) => {
    const data = await apiLogin(email, password);
    get().setAuth({ token: data.token, user: data.user });
    return data.user;
  },

  me: async () => {
    try {
      const data = await apiMe();
      set({ user: data.user });
      localStorage.setItem('user', JSON.stringify(data.user));
      return data.user;
    } catch {
      get().clearAuth();
      return null;
    }
  },

  logout: async () => {
    try { await apiLogout(); } catch {}
    get().clearAuth();
  }
}));

export default useAuthStore;
