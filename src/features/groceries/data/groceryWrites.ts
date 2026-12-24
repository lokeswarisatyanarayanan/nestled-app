import type { BatchWriter, Database } from '@/library/database/databaseTypes';

import { newCartDocument } from './cartItemsRepository';
import {
  CART_ITEMS_COLLECTION,
  INVENTORY_ITEMS_COLLECTION,
  SHOPPING_TRIPS_COLLECTION,
} from './groceryCollections';
import { houseItemId, tidyItemName } from '../domain/itemNames';
import {
  levelFromPressed,
  listChangeForLevel,
  type PressedKitchenLevel,
} from '../domain/kitchenLevelChange';
import type { ListItem } from '../domain/ListItem';

export interface KitchenLevelInput {
  familyId: string;
  userId: string;
  name: string;
  category: string | null;
  pressed: PressedKitchenLevel;
  listItem: ListItem | null;
}

export interface FinishShopInput {
  familyId: string;
  userId: string;
  boughtItems: ListItem[];
  tripId: string | null;
}

export interface RestockInput {
  familyId: string;
  userId: string;
  items: { name: string; category: string | null }[];
}

export interface MarkOutInput {
  familyId: string;
  userId: string;
  name: string;
  category: string | null;
  gettingById: string | null;
}

export function createGroceryWrites(database: Database) {
  const endTripInBatch = (batch: BatchWriter, tripId: string | null) => {
    if (!tripId) return;
    batch.update(SHOPPING_TRIPS_COLLECTION, tripId, {
      isActive: false,
      finishedAt: database.serverTime,
    });
  };

  const markOutInBatch = (batch: BatchWriter, input: MarkOutInput) => {
    const itemId = houseItemId(input.familyId, input.name);
    batch.set(
      INVENTORY_ITEMS_COLLECTION,
      itemId,
      {
        familyId: input.familyId,
        name: tidyItemName(input.name),
        category: input.category,
        state: 'out',
        updatedById: input.userId,
        updatedAt: database.serverTime,
      },
      { merge: true },
    );
    const { gettingById, ...cartDocument } = newCartDocument(
      database,
      input.familyId,
      input.userId,
      {
        name: input.name,
        category: input.category,
        reason: 'out',
        isPicked: false,
        gettingById: input.gettingById,
      },
    );
    batch.set(
      CART_ITEMS_COLLECTION,
      itemId,
      gettingById ? { ...cartDocument, gettingById } : cartDocument,
      { merge: true },
    );
  };

  return {
    setKitchenLevel(input: KitchenLevelInput): Promise<void> {
      const itemId = houseItemId(input.familyId, input.name);
      const listChange = listChangeForLevel(input.pressed, input.listItem);

      return database.runBatch(batch => {
        batch.set(
          INVENTORY_ITEMS_COLLECTION,
          itemId,
          {
            familyId: input.familyId,
            name: tidyItemName(input.name),
            category: input.category,
            state: levelFromPressed(input.pressed),
            updatedById: input.userId,
            updatedAt: database.serverTime,
          },
          { merge: true },
        );
        if (listChange.kind === 'add') {
          batch.set(
            CART_ITEMS_COLLECTION,
            itemId,
            newCartDocument(database, input.familyId, input.userId, {
              name: input.name,
              category: input.category,
              reason: listChange.reason,
              isPicked: false,
              gettingById: null,
            }),
            { merge: true },
          );
        }
        if (listChange.kind === 'setReason') {
          batch.update(CART_ITEMS_COLLECTION, itemId, {
            reason: listChange.reason,
            updatedAt: database.serverTime,
          });
        }
        if (listChange.kind === 'remove') batch.delete(CART_ITEMS_COLLECTION, itemId);
      });
    },

    finishShop({ familyId, userId, boughtItems, tripId }: FinishShopInput): Promise<void> {
      return database.runBatch(batch => {
        boughtItems.forEach(item => {
          batch.delete(CART_ITEMS_COLLECTION, item.id);
          batch.set(
            INVENTORY_ITEMS_COLLECTION,
            houseItemId(familyId, item.name),
            {
              familyId,
              name: item.name,
              category: item.category,
              state: 'plenty',
              lastBoughtAt: database.serverTime,
              updatedById: userId,
              updatedAt: database.serverTime,
            },
            { merge: true },
          );
        });
        endTripInBatch(batch, tripId);
      });
    },

    restock({ familyId, userId, items }: RestockInput): Promise<void> {
      return database.runBatch(batch => {
        items.forEach(item => {
          const itemId = houseItemId(familyId, item.name);
          batch.delete(CART_ITEMS_COLLECTION, itemId);
          batch.set(
            INVENTORY_ITEMS_COLLECTION,
            itemId,
            {
              familyId,
              name: tidyItemName(item.name),
              category: item.category,
              state: 'plenty',
              lastBoughtAt: database.serverTime,
              updatedById: userId,
              updatedAt: database.serverTime,
            },
            { merge: true },
          );
        });
      });
    },

    endTrip(tripId: string | null): Promise<void> {
      return database.runBatch(batch => endTripInBatch(batch, tripId));
    },

    markOut(input: MarkOutInput): Promise<void> {
      return database.runBatch(batch => markOutInBatch(batch, input));
    },

    claimItem(input: MarkOutInput): Promise<void> {
      return database.runBatch(batch =>
        markOutInBatch(batch, { ...input, gettingById: input.userId }),
      );
    },
  };
}
