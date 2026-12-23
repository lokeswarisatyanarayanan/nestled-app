import { database } from '@/library/database/database';

import type { GroceryCategory, GroceryItem, IGroceryRepository } from '../../domain';
import { sortCategoriesByOrder } from '../../domain';

const GROCERY_ITEMS_COLLECTION = 'groceryItems';
const GROCERY_CATEGORIES_COLLECTION = 'groceryCategories';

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
  subscribeToItems(onData, onError) {
    return database.subscribeToQuery<FirestoreGroceryItem>(
      GROCERY_ITEMS_COLLECTION,
      [],
      documents => onData(documents.map(mapGroceryItem)),
      onError,
    );
  },

  subscribeToCategories(onData, onError) {
    return database.subscribeToQuery<FirestoreGroceryCategory>(
      GROCERY_CATEGORIES_COLLECTION,
      [],
      documents => onData(sortCategoriesByOrder(documents.map(mapGroceryCategory))),
      onError,
    );
  },
};
