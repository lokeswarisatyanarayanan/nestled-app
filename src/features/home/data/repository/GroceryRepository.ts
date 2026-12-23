import { getCollection } from '@/library/firebase/firestore/client';

import type { GroceryCategory, GroceryItem, IGroceryRepository } from '../../domain';

type FirestoreGroceryItem = Omit<GroceryItem, 'id' | 'categoryId'> & {
  'category-id': string;
};

type FirestoreGroceryCategory = Omit<GroceryCategory, 'id'>;

function mapGroceryItem(doc: FirestoreGroceryItem & { id: string }): GroceryItem {
  return {
    id: doc.id,
    name: doc.name,
    category: doc.category,
    categoryId: doc['category-id'],
    emoji: doc.emoji,
    defaultQuantity: doc.defaultQuantity,
    unit: doc.unit,
    frequency: doc.frequency,
    funFact: doc.funFact,
    iconUrl: doc.iconUrl,
  };
}

function mapGroceryCategory(doc: FirestoreGroceryCategory & { id: string }): GroceryCategory {
  return {
    id: doc.id,
    name: doc.name,
    slug: doc.slug,
    emoji: doc.emoji,
    order: doc.order,
  };
}

export const groceryRepository: IGroceryRepository = {
  async getItems(): Promise<GroceryItem[]> {
    const docs = await getCollection<FirestoreGroceryItem>('groceryItems');
    return docs.map(mapGroceryItem);
  },

  async getCategories(): Promise<GroceryCategory[]> {
    const docs = await getCollection<FirestoreGroceryCategory>('groceryCategories');
    return docs.map(mapGroceryCategory).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  },
};
