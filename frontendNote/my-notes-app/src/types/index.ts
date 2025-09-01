// File: src/types/index.ts

export interface User {
  id: string;
  name: string;
  email: string;
  imageUrl?: string;
}

export interface Note {
  id: string;
  content: string;
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (userData: User, token: string) => void;
  logout: () => void;
}