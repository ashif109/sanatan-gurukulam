import { create } from 'zustand';
import { UserProfile } from '../types';

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthModalOpen: boolean;
  authView: 'login' | 'signup';
  isLoading: boolean;
  error: string | null;
  login: (userData: any) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  openAuthModal: (view?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  setAuthView: (view: 'login' | 'signup') => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem('sanatan_user') || 'null'),
  token: localStorage.getItem('sanatan_token') || null,
  isAuthModalOpen: false,
  authView: 'login',
  isLoading: false,
  error: null,

  login: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      const mappedUser = {
        ...data.user,
        name: data.user.fullName || data.user.name,
        role: data.user.role.toLowerCase(), // convert 'STUDENT' to 'student'
        avatarUrl: data.user.profileImageUrl || '',
      };

      localStorage.setItem('sanatan_token', data.token);
      localStorage.setItem('sanatan_user', JSON.stringify(mappedUser));

      set({ 
        user: mappedUser, 
        token: data.token,
        isAuthModalOpen: false,
        isLoading: false
      });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      const mappedUser = {
        ...data.user,
        name: data.user.fullName || data.user.name,
        role: data.user.role.toLowerCase(),
        avatarUrl: data.user.profileImageUrl || '',
      };

      localStorage.setItem('sanatan_token', data.token);
      localStorage.setItem('sanatan_user', JSON.stringify(mappedUser));

      set({ 
        user: mappedUser, 
        token: data.token,
        isAuthModalOpen: false,
        isLoading: false
      });
    } catch (err: any) {
      if (Array.isArray(err.message)) {
        set({ error: err.message[0]?.message || 'Registration failed', isLoading: false });
      } else {
        set({ error: err.message, isLoading: false });
      }
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem('sanatan_token');
    localStorage.removeItem('sanatan_user');
    set({ user: null, token: null });
  },
  
  openAuthModal: (view = 'login') => set({ isAuthModalOpen: true, authView: view, error: null }),
  
  closeAuthModal: () => set({ isAuthModalOpen: false, error: null }),
  
  setAuthView: (view) => set({ authView: view, error: null }),
  
  clearError: () => set({ error: null })
}));
