import type {
  Database,
  OnData,
  OnError,
  StopListening,
  StoredDocument,
} from '@/library/database/databaseTypes';

import {
  INVENTORY_ITEMS_COLLECTION,
  whereFamily,
  type StoredInventoryItem,
} from './groceryCollections';
import { houseItemId, tidyItemName } from '../domain/itemNames';
import { sortByName, type KitchenItem } from '../domain/KitchenItem';

export interface NewKitchenItem {
  name: string;
  category: string | null;
}

export function toKitchenItem(document: StoredDocument<StoredInventoryItem>): KitchenItem {
  return {
    id: document.id,
    name: document.name,
    category: document.category ?? null,
    level: document.state,
    lastBoughtAt: document.lastBoughtAt ?? null,
    updatedById: document.updatedById ?? null,
    updatedAt: document.updatedAt ?? null,
  };
}

export function createInventoryItemsRepository(database: Database) {
  return {
    subscribeToKitchenItems(
      familyId: string,
      onData: OnData<KitchenItem[]>,
      onError: OnError,
    ): StopListening {
      return database.subscribeToQuery<StoredInventoryItem>(
        INVENTORY_ITEMS_COLLECTION,
        whereFamily(familyId),
        documents => onData(sortByName(documents.map(toKitchenItem))),
        onError,
      );
    },

    trackItems(familyId: string, userId: string, items: NewKitchenItem[]): Promise<void> {
      return database.runBatch(batch => {
        items.forEach(item => {
          batch.set(INVENTORY_ITEMS_COLLECTION, houseItemId(familyId, item.name), {
            familyId,
            name: tidyItemName(item.name),
            category: item.category,
            state: 'plenty',
            lastBoughtAt: null,
            updatedById: userId,
            updatedAt: database.serverTime,
          });
        });
      });
    },

    stopTracking(itemIds: string[]): Promise<void> {
      return database.runBatch(batch => {
        itemIds.forEach(itemId => batch.delete(INVENTORY_ITEMS_COLLECTION, itemId));
      });
    },
  };
}

export type InventoryItemsRepository = ReturnType<typeof createInventoryItemsRepository>;
