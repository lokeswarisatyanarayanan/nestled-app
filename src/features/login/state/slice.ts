import type { CreateSlice } from '@src/library/state';
import type { AppState } from '@src/state/createSlices';

import { authRepository } from '../data';
import type { User } from '../domain';

export interface AuthSlice {
  email: string;
  password: string;
  confirmPassword: string;
  user: User | null;
  isLoading: boolean;
  error: string | null;

  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
  clearAuthState: () => void;

  login: () => Promise<void>;
  signup: () => Promise<void>;
  logout: () => Promise<void>;
}

export const createAuthSlice: CreateSlice<AuthSlice, AppState> = (set, get) => ({
  email: '',
  password: '',
  confirmPassword: '',
  user: null,
  isLoading: false,
  error: null,

  setEmail: value =>
    set(state => {
      state.auth.email = value;
    }),

  setPassword: value =>
    set(state => {
      state.auth.password = value;
    }),

  setConfirmPassword: value =>
    set(state => {
      state.auth.confirmPassword = value;
    }),

  clearAuthState: () =>
    set(state => {
      state.auth.email = '';
      state.auth.password = '';
      state.auth.confirmPassword = '';
      state.auth.error = null;
      state.auth.isLoading = false;
    }),

  login: async () => {
    const { email, password } = get().auth;

    set(state => {
      state.auth.isLoading = true;
      state.auth.error = null;
    });

    try {
      const result = await authRepository.login({ email, password });
      set(state => {
        state.auth.user = result.user;
        state.app.authenticated = true;
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Login failed. Please try again.';
      set(state => {
        state.auth.error = message;
      });
      throw error;
    } finally {
      set(state => {
        state.auth.isLoading = false;
      });
    }
  },

  signup: async () => {
    const { email, password } = get().auth;

    set(state => {
      state.auth.isLoading = true;
      state.auth.error = null;
    });

    try {
      const result = await authRepository.login({ email, password });
      set(state => {
        state.auth.user = result.user;
        state.app.authenticated = true;
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Signup failed. Please try again.';
      set(state => {
        state.auth.error = message;
      });
      throw error;
    } finally {
      set(state => {
        state.auth.isLoading = false;
      });
    }
  },

  logout: async () => {
    set(state => {
      state.auth.isLoading = true;
    });

    try {
      await authRepository.logout();
      set(state => {
        state.auth.user = null;
        state.auth.email = '';
        state.auth.password = '';
        state.auth.confirmPassword = '';
        state.app.authenticated = false;
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Logout failed.';
      set(state => {
        state.auth.error = message;
      });
    } finally {
      set(state => {
        state.auth.isLoading = false;
      });
    }
  },
});
