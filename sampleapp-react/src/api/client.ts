import axios from 'axios';

const API_URL = 'http://localhost:5197/api';

let activeRequests = 0;
let loadingCallback: ((loading: boolean) => void) | null = null;

export const setLoadingCallback = (callback: (loading: boolean) => void) => {
  loadingCallback = callback;
};

const updateLoadingState = () => {
  if (loadingCallback) {
    loadingCallback(activeRequests > 0);
  }
};

// Функция для получения токена из localStorage
const getToken = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      return user.token;
    } catch {
      return null;
    }
  }
  return null;
};

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// JWT интерцептор - добавляет токен к каждому запросу
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  
  // Не добавляем токен для запросов авторизации
  const isAuthRequest = config.url?.includes('/Users/Login') || config.url?.includes('/Users/Register');
  
  if (token && !isAuthRequest) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('JWT токен добавлен к запросу');
  }

  activeRequests++;
  updateLoadingState();
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    activeRequests--;
    updateLoadingState();
    return response;
  },
  (error) => {
    activeRequests--;
    updateLoadingState();

    // Если получили 401 - токен истек или недействителен
    if (error.response?.status === 401) {
      console.log('Получена ошибка 401 Unauthorized');
      // Можно автоматически выйти
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('storage')); // Уведомляем другие вкладки
    }

    return Promise.reject(error);
  }
);