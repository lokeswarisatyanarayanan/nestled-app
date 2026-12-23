import type {
  Database,
  DocumentData,
  OnData,
  OnError,
  StopListening,
  StoredDocument,
} from '@/library/database/databaseTypes';

import { CART_ITEMS_COLLECTION, whereFamily, type StoredCartItem } from './groceryCollections';
import { hasItemName, houseItemId, tidyItemName } from '../domain/itemNames';
import {
  quantityOrDefault,
  sortOldestFirst,
  textOrNothing,
  type ListItem,
  type ListReason,
} from '../domain/ListItem';

export interface NewListItem {
  name: string;
  category: string | null;
  reason: ListReason;
  isPicked: boolean;
  gettingById: string | null;
  quantity?: number;
  unit?: string | null;
  memo?: string | null;
}

export interface ListItemDetails {
  quantity?: number;
  memo?: string | null;
}

export function toListItem(document: StoredDocument<StoredCartItem>): ListItem {
  return {
    id: document.id,
    name: document.name,
    category: document.category ?? null,
    quantity: quantityOrDefault(document.quantity),
    unit: textOrNothing(document.unit),
    memo: textOrNothing(document.memo),
    reason: document.reason ?? null,
    addedById: document.addedById,
    gettingById: document.gettingById ?? null,
    isPicked: document.status === 'picked',
    createdAt: document.createdAt ?? null,
    updatedAt: document.updatedAt ?? null,
  };
}

export function newCartDocument(
  database: Database,
  familyId: string,
  addedById: string,
  item: NewListItem,
): DocumentData {
  return {
    familyId,
    name: tidyItemName(item.name),
    category: item.category,
    ...(item.quantity === undefined ? {} : { quantity: quantityOrDefault(item.quantity) }),
    ...(item.unit === undefined ? {} : { unit: textOrNothing(item.unit) }),
    ...(item.memo === undefined ? {} : { memo: textOrNothing(item.memo) }),
    status: item.isPicked ? 'picked' : 'need',
    reason: item.reason,
    addedById,
    gettingById: item.gettingById,
    createdAt: database.serverTime,
    updatedAt: database.serverTime,
  };
}

export function createCartItemsRepository(database: Database) {
  return {
    subscribeToListItems(
      familyId: string,
      onData: OnData<ListItem[]>,
      onError: OnError,
    ): StopListening {
      return database.subscribeToQuery<StoredCartItem>(
        CART_ITEMS_COLLECTION,
        whereFamily(familyId),
        documents => onData(sortOldestFirst(documents.map(toListItem))),
        onError,
      );
    },

    addItems(
      familyId: string,
      addedById: string,
      items: NewListItem[],
      namesOnList: string[] = [],
    ): Promise<void> {
      const newItems = items.filter(item => !hasItemName(namesOnList, item.name));
      if (newItems.length === 0) return Promise.resolve();

      return database.runBatch(batch => {
        newItems.forEach(item => {
          batch.set(
            CART_ITEMS_COLLECTION,
            houseItemId(familyId, item.name),
            newCartDocument(database, familyId, addedById, item),
            { merge: true },
          );
        });
      });
    },

    setPicked(itemId: string, isPicked: boolean): Promise<void> {
      return database.updateDocument(CART_ITEMS_COLLECTION, itemId, {
        status: isPicked ? 'picked' : 'need',
        updatedAt: database.serverTime,
      });
    },

    setDetails(itemId: string, details: ListItemDetails): Promise<void> {
      return database.updateDocument(CART_ITEMS_COLLECTION, itemId, {
        ...(details.quantity === undefined
          ? {}
          : { quantity: quantityOrDefault(details.quantity) }),
        ...(details.memo === undefined ? {} : { memo: textOrNothing(details.memo) }),
        updatedAt: database.serverTime,
      });
    },

    removeItems(itemIds: string[]): Promise<void> {
      return database.runBatch(batch => {
        itemIds.forEach(itemId => batch.delete(CART_ITEMS_COLLECTION, itemId));
      });
    },

    putBack(familyId: string, items: ListItem[]): Promise<void> {
      return database.runBatch(batch => {
        items.forEach(item => {
          batch.set(CART_ITEMS_COLLECTION, item.id, {
            familyId,
            name: item.name,
            category: item.category,
            quantity: item.quantity,
            unit: item.unit,
            memo: item.memo,
            status: item.isPicked ? 'picked' : 'need',
            reason: item.reason,
            addedById: item.addedById,
            gettingById: item.gettingById,
            createdAt: item.createdAt ?? database.serverTime,
            updatedAt: database.serverTime,
          });
        });
      });
    },
  };
}

export type CartItemsRepository = ReturnType<typeof createCartItemsRepository>;
