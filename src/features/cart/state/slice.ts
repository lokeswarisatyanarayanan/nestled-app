import type { CreateSlice } from '@src/library/state';
import type { AppState } from '@src/state/createSlices';

import { cartRepository } from '../data';
import type {
  CartItem,
  CartItemStatus,
  CartMember,
  SuggestedItem,
  AddToCartInput,
} from '../domain';

export interface CartSlice {
  cartItems: CartItem[];
  members: CartMember[];
  suggestedItems: SuggestedItem[];
  currentFamilyId: string;
  isLoading: boolean;
  error: string | null;

  // Actions
  setCurrentFamily: (familyId: string) => void;
  fetchCartItems: () => Promise<void>;
  fetchMembers: () => Promise<void>;
  fetchSuggestedItems: () => Promise<void>;
  addToCart: (input: Omit<AddToCartInput, 'familyId'>) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  incrementQuantity: (itemId: string) => Promise<void>;
  decrementQuantity: (itemId: string) => Promise<void>;
  updateStatus: (itemId: string, status: CartItemStatus) => Promise<void>;
  togglePickedUp: (itemId: string) => Promise<void>;
  toggleNotAvailable: (itemId: string) => Promise<void>;
  updateNote: (itemId: string, note: string | undefined) => Promise<void>;
  assignToMember: (itemId: string, memberId: string | undefined) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  finishShopping: () => Promise<void>;
  clearError: () => void;
}

export const createCartSlice: CreateSlice<CartSlice, AppState> = (set, get) => ({
  cartItems: [],
  members: [],
  suggestedItems: [],
  currentFamilyId: 'default-family', // TODO: Get from auth
  isLoading: false,
  error: null,

  setCurrentFamily: (familyId: string) => {
    set(state => {
      state.cart.currentFamilyId = familyId;
    });
  },

  clearError: () => {
    set(state => {
      state.cart.error = null;
    });
  },

  fetchCartItems: async () => {
    const familyId = get().cart.currentFamilyId;
    set(state => {
      state.cart.isLoading = true;
      state.cart.error = null;
    });

    try {
      const items = await cartRepository.getCartItems(familyId);
      console.log('[Cart] Fetched items from Firestore:', items.length, 'for family:', familyId);

      // Enrich items with member data
      const members = get().cart.members;
      const enrichedItems = items.map(item => ({
        ...item,
        addedBy: members.find(m => m.id === item.addedById),
        assignedTo: item.assignedToId ? members.find(m => m.id === item.assignedToId) : undefined,
      }));

      set(state => {
        state.cart.cartItems = enrichedItems;
      });
    } catch (error: unknown) {
      console.error('[Cart] Failed to fetch items:', error);
      const message = error instanceof Error ? error.message : 'Failed to load cart items';
      set(state => {
        state.cart.error = message;
      });
    } finally {
      set(state => {
        state.cart.isLoading = false;
      });
    }
  },

  fetchMembers: async () => {
    const familyId = get().cart.currentFamilyId;
    try {
      const members = await cartRepository.getMembers(familyId);
      set(state => {
        state.cart.members = members;
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load members';
      set(state => {
        state.cart.error = message;
      });
    }
  },

  fetchSuggestedItems: async () => {
    const familyId = get().cart.currentFamilyId;
    try {
      const items = await cartRepository.getSuggestedItems(familyId);
      set(state => {
        state.cart.suggestedItems = items;
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load suggestions';
      set(state => {
        state.cart.error = message;
      });
    }
  },

  addToCart: async (input: Omit<AddToCartInput, 'familyId'>) => {
    const familyId = get().cart.currentFamilyId;

    // Check if item already exists
    const existingItem = get().cart.cartItems.find(
      item => item.groceryItemId === input.groceryItemId && item.status === 'need',
    );

    if (existingItem) {
      // Increment quantity instead
      await get().cart.incrementQuantity(existingItem.id);
      return;
    }

    try {
      // Build clean input without undefined values (Firestore doesn't accept undefined)
      const addInput: Parameters<typeof cartRepository.addToCart>[0] = {
        groceryItemId: input.groceryItemId,
        name: input.name,
        iconUrl: input.iconUrl,
        quantity: input.quantity,
        addedById: input.addedById,
        category: input.category,
        familyId,
      };
      if (input.note) {
        addInput.note = input.note;
      }
      console.log('[Cart] Adding to cart with input:', JSON.stringify(addInput));
      const newItem = await cartRepository.addToCart(addInput);

      // Enrich with member data
      const members = get().cart.members;
      const enrichedItem: CartItem = {
        ...newItem,
        addedBy: members.find(m => m.id === newItem.addedById),
      };

      set(state => {
        state.cart.cartItems = [enrichedItem, ...state.cart.cartItems];
      });
    } catch (error: unknown) {
      console.error('[Cart] Failed to add item:', error);
      const message = error instanceof Error ? error.message : 'Failed to add item';
      set(state => {
        state.cart.error = message;
      });
    }
  },

  updateQuantity: async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await get().cart.removeFromCart(itemId);
      return;
    }

    // Optimistic update
    set(state => {
      const item = state.cart.cartItems.find(i => i.id === itemId);
      if (item) {
        item.quantity = quantity;
      }
    });

    try {
      await cartRepository.updateQuantity(itemId, quantity);
    } catch (error: unknown) {
      // Revert on error
      await get().cart.fetchCartItems();
      const message = error instanceof Error ? error.message : 'Failed to update quantity';
      set(state => {
        state.cart.error = message;
      });
    }
  },

  incrementQuantity: async (itemId: string) => {
    const item = get().cart.cartItems.find(i => i.id === itemId);
    if (item) {
      await get().cart.updateQuantity(itemId, item.quantity + 1);
    }
  },

  decrementQuantity: async (itemId: string) => {
    const item = get().cart.cartItems.find(i => i.id === itemId);
    if (item) {
      await get().cart.updateQuantity(itemId, item.quantity - 1);
    }
  },

  updateStatus: async (itemId: string, status: CartItemStatus) => {
    // Optimistic update
    set(state => {
      const item = state.cart.cartItems.find(i => i.id === itemId);
      if (item) {
        item.status = status;
      }
    });

    try {
      await cartRepository.updateStatus(itemId, status);
    } catch (error: unknown) {
      await get().cart.fetchCartItems();
      const message = error instanceof Error ? error.message : 'Failed to update status';
      set(state => {
        state.cart.error = message;
      });
    }
  },

  togglePickedUp: async (itemId: string) => {
    const item = get().cart.cartItems.find(i => i.id === itemId);
    if (item) {
      const newStatus = item.status === 'picked_up' ? 'need' : 'picked_up';
      await get().cart.updateStatus(itemId, newStatus);
    }
  },

  toggleNotAvailable: async (itemId: string) => {
    const item = get().cart.cartItems.find(i => i.id === itemId);
    if (item) {
      const newStatus = item.status === 'not_available' ? 'need' : 'not_available';
      await get().cart.updateStatus(itemId, newStatus);
    }
  },

  updateNote: async (itemId: string, note: string | undefined) => {
    // Optimistic update
    set(state => {
      const item = state.cart.cartItems.find(i => i.id === itemId);
      if (item) {
        item.note = note;
      }
    });

    try {
      await cartRepository.updateNote(itemId, note);
    } catch (error: unknown) {
      await get().cart.fetchCartItems();
      const message = error instanceof Error ? error.message : 'Failed to update note';
      set(state => {
        state.cart.error = message;
      });
    }
  },

  assignToMember: async (itemId: string, memberId: string | undefined) => {
    const members = get().cart.members;

    // Optimistic update
    set(state => {
      const item = state.cart.cartItems.find(i => i.id === itemId);
      if (item) {
        item.assignedToId = memberId;
        item.assignedTo = memberId ? members.find(m => m.id === memberId) : undefined;
      }
    });

    try {
      await cartRepository.assignToMember(itemId, memberId);
    } catch (error: unknown) {
      await get().cart.fetchCartItems();
      const message = error instanceof Error ? error.message : 'Failed to assign item';
      set(state => {
        state.cart.error = message;
      });
    }
  },

  removeFromCart: async (itemId: string) => {
    // Optimistic update
    set(state => {
      state.cart.cartItems = state.cart.cartItems.filter(i => i.id !== itemId);
    });

    try {
      await cartRepository.removeFromCart(itemId);
    } catch (error: unknown) {
      await get().cart.fetchCartItems();
      const message = error instanceof Error ? error.message : 'Failed to remove item';
      set(state => {
        state.cart.error = message;
      });
    }
  },

  finishShopping: async () => {
    const familyId = get().cart.currentFamilyId;

    // Optimistic update
    set(state => {
      state.cart.cartItems = state.cart.cartItems.filter(i => i.status !== 'picked_up');
    });

    try {
      await cartRepository.removePickedUpItems(familyId);
    } catch (error: unknown) {
      await get().cart.fetchCartItems();
      const message = error instanceof Error ? error.message : 'Failed to finish shopping';
      set(state => {
        state.cart.error = message;
      });
    }
  },
});
