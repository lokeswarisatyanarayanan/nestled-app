import { useCallback, useMemo } from 'react';

import { useQuery, useQueryClient } from '@tanstack/react-query';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import type { CartItem, CartMember, SuggestedItem, CartSection } from '../domain';
import {
  attachMembers,
  countTotalQuantity,
  findItemStillNeeded,
  groupByCategory,
  selectPickedUpItems,
  toggleStatus,
} from '../domain';
import {
  cartKeys,
  useAddToCartMutation,
  useAssignToMemberMutation,
  cartItemsQueryOptions,
  cartMembersQueryOptions,
  useFinishShoppingMutation,
  useRemoveFromCartMutation,
  suggestedItemsQueryOptions,
  useUpdateNoteMutation,
  useUpdateQuantityMutation,
  useUpdateStatusMutation,
} from '../query';

const NO_ITEMS: CartItem[] = [];
const NO_MEMBERS: CartMember[] = [];
const NO_SUGGESTED_ITEMS: SuggestedItem[] = [];

export interface AddToCartRequest {
  groceryItemId: string;
  name: string;
  iconUrl: string;
  category: string;
  quantity?: number;
  note?: string;
}

export interface UseCartReturn {
  cartItems: CartItem[];
  sections: CartSection[];
  members: CartMember[];
  suggestedItems: SuggestedItem[];
  isLoading: boolean;
  errorMessage: string | null;

  totalItems: number;
  pickedUpCount: number;
  hasPickedUpItems: boolean;

  addToCart: (request: AddToCartRequest) => void;
  addSuggestedItem: (item: SuggestedItem) => void;
  incrementQuantity: (itemId: string) => void;
  decrementQuantity: (itemId: string) => void;
  togglePickedUp: (itemId: string) => void;
  toggleNotAvailable: (itemId: string) => void;
  updateNote: (itemId: string, note: string | undefined) => void;
  assignMultipleToMember: (itemIds: string[], memberId: string) => void;
  finishShopping: () => void;
  retry: () => void;
}

export function useCart(): UseCartReturn {
  const { familyId, userId } = useCurrentSession();
  const queryClient = useQueryClient();

  const cartItemsQuery = useQuery(cartItemsQueryOptions(familyId));
  const membersQuery = useQuery(cartMembersQueryOptions(familyId));
  const suggestedItemsQuery = useQuery(suggestedItemsQueryOptions(familyId));

  const { mutate: addItem } = useAddToCartMutation();
  const { mutate: changeQuantity } = useUpdateQuantityMutation();
  const { mutate: changeStatus } = useUpdateStatusMutation();
  const { mutate: changeNote } = useUpdateNoteMutation();
  const { mutate: assignItems } = useAssignToMemberMutation();
  const { mutate: removeItems } = useRemoveFromCartMutation();
  const { mutate: finishShop } = useFinishShoppingMutation();

  const members = membersQuery.data ?? NO_MEMBERS;
  const suggestedItems = suggestedItemsQuery.data ?? NO_SUGGESTED_ITEMS;

  const cartItems = useMemo(
    () => attachMembers(cartItemsQuery.data ?? NO_ITEMS, members),
    [cartItemsQuery.data, members],
  );
  const sections = useMemo(() => groupByCategory(cartItems), [cartItems]);
  const totalItems = useMemo(() => countTotalQuantity(cartItems), [cartItems]);
  const pickedUpCount = useMemo(() => selectPickedUpItems(cartItems).length, [cartItems]);

  const readLatestItems = useCallback(
    () => queryClient.getQueryData<CartItem[]>(cartKeys.items(familyId)) ?? NO_ITEMS,
    [queryClient, familyId],
  );

  const setQuantity = useCallback(
    (itemId: string, quantity: number) => {
      if (quantity <= 0) {
        removeItems([itemId]);
        return;
      }
      changeQuantity({ itemId, quantity });
    },
    [changeQuantity, removeItems],
  );

  const changeQuantityBy = useCallback(
    (itemId: string, difference: number) => {
      const item = readLatestItems().find(candidate => candidate.id === itemId);
      if (item) {
        setQuantity(itemId, item.quantity + difference);
      }
    },
    [readLatestItems, setQuantity],
  );

  const incrementQuantity = useCallback(
    (itemId: string) => changeQuantityBy(itemId, 1),
    [changeQuantityBy],
  );

  const decrementQuantity = useCallback(
    (itemId: string) => changeQuantityBy(itemId, -1),
    [changeQuantityBy],
  );

  const addToCart = useCallback(
    (request: AddToCartRequest) => {
      const itemStillNeeded = findItemStillNeeded(readLatestItems(), request.groceryItemId);
      if (itemStillNeeded) {
        setQuantity(itemStillNeeded.id, itemStillNeeded.quantity + 1);
        return;
      }

      addItem({
        groceryItemId: request.groceryItemId,
        name: request.name,
        iconUrl: request.iconUrl,
        category: request.category,
        quantity: request.quantity ?? 1,
        note: request.note,
        addedById: userId,
        familyId,
      });
    },
    [addItem, familyId, readLatestItems, setQuantity, userId],
  );

  const addSuggestedItem = useCallback(
    (item: SuggestedItem) => {
      addToCart({
        groceryItemId: item.id,
        name: item.name,
        iconUrl: item.iconUrl,
        category: item.category,
      });
    },
    [addToCart],
  );

  const toggleItemStatus = useCallback(
    (itemId: string, target: 'picked_up' | 'not_available') => {
      const item = readLatestItems().find(candidate => candidate.id === itemId);
      if (item) {
        changeStatus({ itemId, status: toggleStatus(item.status, target) });
      }
    },
    [changeStatus, readLatestItems],
  );

  const togglePickedUp = useCallback(
    (itemId: string) => toggleItemStatus(itemId, 'picked_up'),
    [toggleItemStatus],
  );

  const toggleNotAvailable = useCallback(
    (itemId: string) => toggleItemStatus(itemId, 'not_available'),
    [toggleItemStatus],
  );

  const updateNote = useCallback(
    (itemId: string, note: string | undefined) => changeNote({ itemId, note }),
    [changeNote],
  );

  const assignMultipleToMember = useCallback(
    (itemIds: string[], memberId: string) => assignItems({ itemIds, memberId }),
    [assignItems],
  );

  const finishShopping = useCallback(() => {
    const pickedUpItemIds = selectPickedUpItems(readLatestItems()).map(item => item.id);
    if (pickedUpItemIds.length > 0) {
      finishShop(pickedUpItemIds);
    }
  }, [finishShop, readLatestItems]);

  const { refetch } = cartItemsQuery;
  const retry = useCallback(() => {
    refetch();
  }, [refetch]);

  return {
    cartItems,
    sections,
    members,
    suggestedItems,
    isLoading: cartItemsQuery.isPending,
    errorMessage: cartItemsQuery.error ? cartItemsQuery.error.message : null,

    totalItems,
    pickedUpCount,
    hasPickedUpItems: pickedUpCount > 0,

    addToCart,
    addSuggestedItem,
    incrementQuantity,
    decrementQuantity,
    togglePickedUp,
    toggleNotAvailable,
    updateNote,
    assignMultipleToMember,
    finishShopping,
    retry,
  };
}
