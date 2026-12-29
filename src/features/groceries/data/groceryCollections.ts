import type { Level } from '../domain/Level';
import type { ListItemStatus, ListReason } from '../domain/ListItem';

export const CART_ITEMS_COLLECTION = 'cartItems';
export const INVENTORY_ITEMS_COLLECTION = 'inventoryItems';
export const SHOPPING_TRIPS_COLLECTION = 'shoppingTrips';
export const GROCERY_ITEMS_COLLECTION = 'groceryItems';
export const GROCERY_CATEGORIES_COLLECTION = 'groceryCategories';

export interface StoredCartItem {
  familyId: string;
  name: string;
  category?: string | null;
  quantity?: number | null;
  unit?: string | null;
  memo?: string | null;
  status: ListItemStatus;
  reason?: ListReason;
  addedById: string;
  gettingById?: string | null;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface StoredInventoryItem {
  familyId: string;
  name: string;
  category?: string | null;
  state: Level;
  lastBoughtAt?: Date | null;
  updatedById?: string | null;
  updatedAt?: Date | null;
}

export interface StoredShoppingTrip {
  familyId: string;
  shopperId: string;
  isActive: boolean;
  startedAt?: Date | null;
  finishedAt?: Date | null;
}

export interface StoredGroceryItem {
  name: string;
  category: string;
  'category-id': string;
}

export interface StoredGroceryCategory {
  name: string;
  order?: number;
}

export function whereFamily(familyId: string) {
  return [{ field: 'familyId', equals: familyId }];
}
