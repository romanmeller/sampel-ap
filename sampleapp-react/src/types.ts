export type User = {
  id: number;
  name: string;
  login: string;
  password: string;
  token: string; // JWT токен
};

export type LoginData = {
  login: string;
  password: string;
};

export type RegisterData = {
  login: string;
  password: string;
  name?: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};