import { useEffect, useMemo, useState } from 'react';

import { useAppStore } from '@src/state';

import type { GroceryCategory, GroceryItem } from '../domain';

export interface UseHomeReturn {
  groceryItems: GroceryItem[];
  groceryCategories: GroceryCategory[];
  isLoading: boolean;
  error: string | null;
  searchResults: GroceryItem[];
  categoryFilteredItems: GroceryItem[];
  selectedCategory: string;
  searchText: string;
  clearError: () => void;
  setSelectedCategory: (category: string) => void;
  setSearchText: (text: string) => void;
}

export function useHome(): UseHomeReturn {
  const groceryItems = useAppStore(state => state.home.groceryItems);
  const groceryCategories = useAppStore(state => state.home.groceryCategories);
  const isLoading = useAppStore(state => state.home.isLoading);
  const error = useAppStore(state => state.home.error);
  const fetchGroceryItems = useAppStore(state => state.home.fetchGroceryItems);
  const fetchGroceryCategories = useAppStore(state => state.home.fetchGroceryCategories);
  const clearError = useAppStore(state => state.home.clearError);

  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetchGroceryItems();
    fetchGroceryCategories();
  }, [fetchGroceryItems, fetchGroceryCategories]);

  useEffect(() => {
    if (!selectedCategory && groceryCategories.length > 0) {
      setSelectedCategory(groceryCategories[0].slug);
    }
  }, [groceryCategories, selectedCategory]);

  const searchResults = useMemo(() => {
    const normalized = searchText.trim().toLowerCase();
    if (!normalized) return [];

    return groceryItems.filter(item => item.name.toLowerCase().includes(normalized));
  }, [groceryItems, searchText]);

  const categoryFilteredItems = useMemo(() => {
    if (!selectedCategory) return [];
    return groceryItems.filter(
      item => item.categoryId?.toLowerCase() === selectedCategory.toLowerCase(),
    );
  }, [groceryItems, selectedCategory]);

  return {
    groceryItems,
    groceryCategories,
    isLoading,
    error,
    searchResults,
    categoryFilteredItems,
    selectedCategory,
    searchText,
    clearError,
    setSelectedCategory,
    setSearchText,
  };
}
