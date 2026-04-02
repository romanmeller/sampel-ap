import { apiClient } from '../api/client';
import type { User, AuthResponse } from '../types';
import { setUser } from '../contexts/AuthContext';

export const authService = {
  login: async (login: string, password: string): Promise<User> => {
    const response = await apiClient.post<AuthResponse>('/Users/Login', { login, password });
    const user = response.data.user;
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    return user;
  },

  register: async (data: { login: string; password: string; name?: string }) => {
    const response = await apiClient.post<AuthResponse>('/Users', data);
    return response.data.user;
  },

  logout: () => {
    localStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new Event('storage'));
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('user');
  },

  getCurrentUser: (): User | null => {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  },
};