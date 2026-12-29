import type { Database, OnData, OnError, StopListening } from '@/library/database/databaseTypes';

import {
  GROCERY_CATEGORIES_COLLECTION,
  GROCERY_ITEMS_COLLECTION,
  type StoredGroceryCategory,
  type StoredGroceryItem,
} from './groceryCollections';
import { sortCategoriesByOrder, type MasterCategory, type MasterItem } from '../domain/MasterItem';

export function createMasterListRepository(database: Database) {
  return {
    subscribeToItems(onData: OnData<MasterItem[]>, onError: OnError): StopListening {
      return database.subscribeToQuery<StoredGroceryItem>(
        GROCERY_ITEMS_COLLECTION,
        [],
        documents =>
          onData(
            documents.map(document => ({
              id: document.id,
              name: document.name,
              category: document.category,
              categoryId: document['category-id'],
            })),
          ),
        onError,
      );
    },

    subscribeToCategories(onData: OnData<MasterCategory[]>, onError: OnError): StopListening {
      return database.subscribeToQuery<StoredGroceryCategory>(
        GROCERY_CATEGORIES_COLLECTION,
        [],
        documents =>
          onData(
            sortCategoriesByOrder(
              documents.map(document => ({
                id: document.id,
                name: document.name,
                order: document.order ?? 0,
              })),
            ),
          ),
        onError,
      );
    },
  };
}
