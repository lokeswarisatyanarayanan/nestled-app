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
import type { Level } from '../domain/Level';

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

    setLevel(itemId: string, userId: string, level: Level): Promise<void> {
      return database.updateDocument(INVENTORY_ITEMS_COLLECTION, itemId, {
        state: level,
        updatedById: userId,
        updatedAt: database.serverTime,
      });
    },

    stopTracking(itemIds: string[]): Promise<void> {
      return database.runBatch(batch => {
        itemIds.forEach(itemId => batch.delete(INVENTORY_ITEMS_COLLECTION, itemId));
      });
    },

    putBack(familyId: string, items: KitchenItem[]): Promise<void> {
      return database.runBatch(batch => {
        items.forEach(item => {
          batch.set(INVENTORY_ITEMS_COLLECTION, item.id, {
            familyId,
            name: item.name,
            category: item.category,
            state: item.level,
            lastBoughtAt: item.lastBoughtAt,
            updatedById: item.updatedById,
            updatedAt: database.serverTime,
          });
        });
      });
    },
  };
}

export type InventoryItemsRepository = ReturnType<typeof createInventoryItemsRepository>;
