import type { CreateSlice } from '@src/library/state';
import type { AppState } from '@src/state/createSlices';

import { groceryRepository } from '../data';
import type { GroceryCategory, GroceryItem } from '../domain';

export interface HomeSlice {
  groceryItems: GroceryItem[];
  groceryCategories: GroceryCategory[];
  cart: Record<string, number>;
  isLoading: boolean;
  error: string | null;
  fetchGroceryItems: () => Promise<void>;
  fetchGroceryCategories: () => Promise<void>;
  clearError: () => void;
  addToCart: (itemId: string) => void;
  removeFromCart: (itemId: string) => void;
  getCartQuantity: (itemId: string) => number;
}

export const createHomeSlice: CreateSlice<HomeSlice, AppState> = (set, get) => ({
  groceryItems: [],
  groceryCategories: [],
  cart: {},
  isLoading: false,
  error: null,

  clearError: () => {
    set(state => {
      state.home.error = null;
    });
  },

  addToCart: (itemId: string) => {
    set(state => {
      const currentQty = state.home.cart[itemId] || 0;
      state.home.cart[itemId] = currentQty + 1;
    });
  },

  removeFromCart: (itemId: string) => {
    set(state => {
      const currentQty = state.home.cart[itemId] || 0;
      if (currentQty > 1) {
        state.home.cart[itemId] = currentQty - 1;
      } else {
        delete state.home.cart[itemId];
      }
    });
  },

  getCartQuantity: (itemId: string) => {
    return get().home.cart[itemId] || 0;
  },

  fetchGroceryItems: async () => {
    set(state => {
      state.home.isLoading = true;
      state.home.error = null;
    });

    try {
      const items = await groceryRepository.getItems();
      set(state => {
        state.home.groceryItems = items;
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load grocery items';
      set(state => {
        state.home.error = message;
      });
    } finally {
      set(state => {
        state.home.isLoading = false;
      });
    }
  },

  fetchGroceryCategories: async () => {
    try {
      const categories = await groceryRepository.getCategories();
      set(state => {
        state.home.groceryCategories = categories;
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load categories';
      set(state => {
        state.home.error = message;
      });
    }
  },
});
