import type { GroceryCategory, GroceryItem } from '../entities';

export interface IGroceryRepository {
  getItems(): Promise<GroceryItem[]>;
  getCategories(): Promise<GroceryCategory[]>;
}
