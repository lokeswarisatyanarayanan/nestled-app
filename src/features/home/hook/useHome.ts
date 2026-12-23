import { useCallback, useMemo, useState } from 'react';

import { useQuery } from '@tanstack/react-query';

import { mapNeededEntriesByGroceryItemId, useCart } from '@/features/cart';

import type { GroceryCategory, GroceryItem } from '../domain';
import { filterGroceryItemsByCategory, searchGroceryItems } from '../domain';
import { groceryCategoriesQueryOptions, groceryItemsQueryOptions } from '../query';

const NO_ITEMS: GroceryItem[] = [];
const NO_CATEGORIES: GroceryCategory[] = [];

export interface UseHomeReturn {
  groceryCategories: GroceryCategory[];
  displayItems: GroceryItem[];
  isLoading: boolean;
  errorMessage: string | null;
  isSearching: boolean;
  selectedCategory: string;
  searchText: string;
  retry: () => void;
  setSelectedCategory: (category: string) => void;
  setSearchText: (text: string) => void;
  getQuantityInCart: (groceryItemId: string) => number;
  addGroceryItemToCart: (groceryItemId: string) => void;
  removeGroceryItemFromCart: (groceryItemId: string) => void;
}

export function useHome(): UseHomeReturn {
  const groceryItemsQuery = useQuery(groceryItemsQueryOptions());
  const groceryCategoriesQuery = useQuery(groceryCategoriesQueryOptions());
  const { cartItems, addToCart, incrementQuantity, decrementQuantity } = useCart();

  const groceryItems = groceryItemsQuery.data ?? NO_ITEMS;
  const groceryCategories = groceryCategoriesQuery.data ?? NO_CATEGORIES;

  const [chosenCategory, setSelectedCategory] = useState('');
  const [searchText, setSearchText] = useState('');

  const selectedCategory = chosenCategory || groceryCategories[0]?.slug || '';
  const isSearching = searchText.trim().length > 0;

  const displayItems = useMemo(
    () =>
      isSearching
        ? searchGroceryItems(groceryItems, searchText)
        : filterGroceryItemsByCategory(groceryItems, selectedCategory),
    [groceryItems, isSearching, searchText, selectedCategory],
  );

  const neededEntries = useMemo(() => mapNeededEntriesByGroceryItemId(cartItems), [cartItems]);

  const getQuantityInCart = useCallback(
    (groceryItemId: string) => neededEntries.get(groceryItemId)?.quantity ?? 0,
    [neededEntries],
  );

  const addGroceryItemToCart = useCallback(
    (groceryItemId: string) => {
      const neededEntry = neededEntries.get(groceryItemId);
      if (neededEntry) {
        incrementQuantity(neededEntry.cartItemId);
        return;
      }

      const groceryItem = groceryItems.find(item => item.id === groceryItemId);
      if (groceryItem) {
        addToCart({
          groceryItemId: groceryItem.id,
          name: groceryItem.name,
          iconUrl: groceryItem.iconUrl ?? '',
          category: groceryItem.category,
        });
      }
    },
    [addToCart, groceryItems, incrementQuantity, neededEntries],
  );

  const removeGroceryItemFromCart = useCallback(
    (groceryItemId: string) => {
      const neededEntry = neededEntries.get(groceryItemId);
      if (neededEntry) {
        decrementQuantity(neededEntry.cartItemId);
      }
    },
    [decrementQuantity, neededEntries],
  );

  const refetchItems = groceryItemsQuery.refetch;
  const refetchCategories = groceryCategoriesQuery.refetch;
  const retry = useCallback(() => {
    refetchItems();
    refetchCategories();
  }, [refetchCategories, refetchItems]);

  const error = groceryItemsQuery.error ?? groceryCategoriesQuery.error;

  return {
    groceryCategories,
    displayItems,
    isLoading: groceryItemsQuery.isPending || groceryCategoriesQuery.isPending,
    errorMessage: error ? error.message : null,
    isSearching,
    selectedCategory,
    searchText,
    retry,
    setSelectedCategory,
    setSearchText,
    getQuantityInCart,
    addGroceryItemToCart,
    removeGroceryItemFromCart,
  };
}
