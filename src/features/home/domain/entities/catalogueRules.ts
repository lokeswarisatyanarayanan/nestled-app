import type { GroceryCategory } from './GroceryCategory';
import type { GroceryItem } from './GroceryItem';

export function sortCategoriesByOrder(categories: GroceryCategory[]): GroceryCategory[] {
  return [...categories].sort((first, second) => (first.order ?? 0) - (second.order ?? 0));
}

export function searchGroceryItems(items: GroceryItem[], searchText: string): GroceryItem[] {
  const normalizedSearchText = searchText.trim().toLowerCase();
  if (!normalizedSearchText) return [];

  return items.filter(item => item.name.toLowerCase().includes(normalizedSearchText));
}

export function filterGroceryItemsByCategory(
  items: GroceryItem[],
  categorySlug: string,
): GroceryItem[] {
  if (!categorySlug) return [];

  const normalizedCategorySlug = categorySlug.toLowerCase();
  return items.filter(item => item.categoryId?.toLowerCase() === normalizedCategorySlug);
}
