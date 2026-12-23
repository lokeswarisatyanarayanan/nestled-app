export interface GroceryItem {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  emoji: string;
  defaultQuantity: number;
  unit: string;
  frequency: string;
  funFact?: string;
  iconUrl?: string;
}
