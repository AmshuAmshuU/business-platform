import { create } from 'zustand';
import Cookies from 'js-cookie';
import api from '@/lib/api';

interface User {
  id: number;
  email: string;
  full_name?: string;
  is_active: boolean;
  is_superuser: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: Cookies.get('token') || null,
  isAuthenticated: !!Cookies.get('token'),
  isLoading: true,

  login: (token, user) => {
    Cookies.set('token', token, { expires: 30 }); // 30 days
    set({ user, token, isAuthenticated: true });
  },

  logout: () => {
    Cookies.remove('token');
    set({ user: null, token: null, isAuthenticated: false });
  },

  checkAuth: async () => {
    const token = Cookies.get('token');
    if (token) {
      try {
        const response = await api.get('/users/me');
        set({ user: response.data, token, isAuthenticated: true, isLoading: false });
      } catch (error) {
        set({ user: null, token: null, isAuthenticated: false, isLoading: false });
        Cookies.remove('token');
      }
    } else {
      set({ isLoading: false });
    }
  },
}));
