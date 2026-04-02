import { apiClient } from './client';
import type { User } from '../types';
import { setUser } from '../contexts/AuthContext';

export const login = async (login: string, password: string): Promise<User> => {
  const response = await apiClient.post('/Users/Login', { login, password });
  return response.data;
};

export const register = async (data: { login: string; password: string; name?: string }) => {
  const response = await apiClient.post('/Users', data);
  
  // Если регистрация успешна, сразу логиним пользователя
  if (response.data && response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
    setUser(response.data); // Обновляем контекст авторизации
  }
  
  return response.data;
};