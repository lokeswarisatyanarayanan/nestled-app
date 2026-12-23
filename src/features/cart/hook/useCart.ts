import { useCallback, useEffect, useMemo } from 'react';

import { useAppStore } from '@src/state';

import type { CartItem, CartMember, SuggestedItem, CartSection } from '../domain';
import { groupByCategory } from '../domain';

export interface UseCartReturn {
  // Data
  cartItems: CartItem[];
  sections: CartSection[];
  members: CartMember[];
  suggestedItems: SuggestedItem[];
  isLoading: boolean;
  error: string | null;

  // Computed
  totalItems: number;
  pickedUpCount: number;
  hasPickedUpItems: boolean;

  // Actions
  addToCart: (input: {
    groceryItemId: string;
    name: string;
    iconUrl: string;
    category: string;
    addedById: string;
    quantity?: number;
    note?: string;
  }) => Promise<void>;
  addSuggestedItem: (item: SuggestedItem, addedById: string) => Promise<void>;
  incrementQuantity: (itemId: string) => Promise<void>;
  decrementQuantity: (itemId: string) => Promise<void>;
  togglePickedUp: (itemId: string) => Promise<void>;
  toggleNotAvailable: (itemId: string) => Promise<void>;
  updateNote: (itemId: string, note: string | undefined) => Promise<void>;
  assignToMember: (itemId: string, memberId: string | undefined) => Promise<void>;
  assignMultipleToMember: (itemIds: string[], memberId: string) => Promise<void>;
  finishShopping: () => Promise<void>;
  refresh: () => Promise<void>;
  clearError: () => void;
}

export function useCart(): UseCartReturn {
  const cartItems = useAppStore(state => state.cart.cartItems);
  const members = useAppStore(state => state.cart.members);
  const suggestedItems = useAppStore(state => state.cart.suggestedItems);
  const isLoading = useAppStore(state => state.cart.isLoading);
  const error = useAppStore(state => state.cart.error);

  const fetchCartItems = useAppStore(state => state.cart.fetchCartItems);
  const fetchMembers = useAppStore(state => state.cart.fetchMembers);
  const fetchSuggestedItems = useAppStore(state => state.cart.fetchSuggestedItems);
  const addToCartAction = useAppStore(state => state.cart.addToCart);
  const incrementQuantityAction = useAppStore(state => state.cart.incrementQuantity);
  const decrementQuantityAction = useAppStore(state => state.cart.decrementQuantity);
  const togglePickedUpAction = useAppStore(state => state.cart.togglePickedUp);
  const toggleNotAvailableAction = useAppStore(state => state.cart.toggleNotAvailable);
  const updateNoteAction = useAppStore(state => state.cart.updateNote);
  const assignToMemberAction = useAppStore(state => state.cart.assignToMember);
  const finishShoppingAction = useAppStore(state => state.cart.finishShopping);
  const clearErrorAction = useAppStore(state => state.cart.clearError);

  // Initial fetch
  useEffect(() => {
    fetchMembers();
    fetchCartItems();
    fetchSuggestedItems();
  }, [fetchMembers, fetchCartItems, fetchSuggestedItems]);

  // Computed values
  const sections = useMemo(() => groupByCategory(cartItems), [cartItems]);

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const pickedUpCount = useMemo(
    () => cartItems.filter(item => item.status === 'picked_up').length,
    [cartItems],
  );

  const hasPickedUpItems = pickedUpCount > 0;

  // Actions
  const addToCart = useCallback(
    async (input: {
      groceryItemId: string;
      name: string;
      iconUrl: string;
      category: string;
      addedById: string;
      quantity?: number;
      note?: string;
    }) => {
      await addToCartAction({
        groceryItemId: input.groceryItemId,
        name: input.name,
        iconUrl: input.iconUrl,
        category: input.category,
        addedById: input.addedById,
        quantity: input.quantity ?? 1,
        note: input.note,
      });
    },
    [addToCartAction],
  );

  const addSuggestedItem = useCallback(
    async (item: SuggestedItem, addedById: string) => {
      await addToCart({
        groceryItemId: item.id,
        name: item.name,
        iconUrl: item.iconUrl,
        category: item.category,
        addedById,
      });
    },
    [addToCart],
  );

  const assignMultipleToMember = useCallback(
    async (itemIds: string[], memberId: string) => {
      await Promise.all(itemIds.map(id => assignToMemberAction(id, memberId)));
    },
    [assignToMemberAction],
  );

  const refresh = useCallback(async () => {
    await Promise.all([fetchCartItems(), fetchMembers(), fetchSuggestedItems()]);
  }, [fetchCartItems, fetchMembers, fetchSuggestedItems]);

  return {
    // Data
    cartItems,
    sections,
    members,
    suggestedItems,
    isLoading,
    error,

    // Computed
    totalItems,
    pickedUpCount,
    hasPickedUpItems,

    // Actions
    addToCart,
    addSuggestedItem,
    incrementQuantity: incrementQuantityAction,
    decrementQuantity: decrementQuantityAction,
    togglePickedUp: togglePickedUpAction,
    toggleNotAvailable: toggleNotAvailableAction,
    updateNote: updateNoteAction,
    assignToMember: assignToMemberAction,
    assignMultipleToMember,
    finishShopping: finishShoppingAction,
    refresh,
    clearError: clearErrorAction,
  };
}
