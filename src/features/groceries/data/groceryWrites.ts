import { addActivityToBatch } from '@/library/activity/activityWrites';
import type { BatchWriter, Database } from '@/library/database/databaseTypes';

import { newCartDocument } from './cartItemsRepository';
import {
  CART_ITEMS_COLLECTION,
  INVENTORY_ITEMS_COLLECTION,
  SHOPPING_TRIPS_COLLECTION,
} from './groceryCollections';
import { hasItemName, houseItemId, tidyItemName } from '../domain/itemNames';
import { itemsToBuy, type KitchenItem } from '../domain/KitchenItem';
import type { ListItem } from '../domain/ListItem';
import type { PutAwayPlan } from '../domain/putAwayPlan';

export interface PutAwayInput {
  familyId: string;
  userId: string;
  plan: PutAwayPlan;
  tripId: string | null;
}

export interface SweepToListInput {
  familyId: string;
  userId: string;
  kitchenItems: KitchenItem[];
  listItems: ListItem[];
}

export interface MarkOutInput {
  familyId: string;
  userId: string;
  name: string;
  category: string | null;
  gettingById: string | null;
}

export interface LeaveShopInput {
  tripId: string | null;
  pickedItemIds: string[];
}

export function createGroceryWrites(database: Database) {
  const finishTrip = (batch: BatchWriter, tripId: string | null) => {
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
    putAway({ familyId, userId, plan, tripId }: PutAwayInput): Promise<void> {
      return database.runBatch(batch => {
        plan.boughtItems.forEach(item => batch.delete(CART_ITEMS_COLLECTION, item.id));
        plan.itemsBackToPlenty.forEach(item => {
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
        plan.itemsStayingOnList
          .filter(item => item.isPicked)
          .forEach(item => {
            batch.update(CART_ITEMS_COLLECTION, item.id, {
              status: 'need',
              updatedAt: database.serverTime,
            });
          });
        finishTrip(batch, tripId);
      });
    },

    putSweepOnList({ familyId, userId, kitchenItems, listItems }: SweepToListInput) {
      const namesToBuy = itemsToBuy(kitchenItems).map(item => item.name);
      const kitchenNames = kitchenItems.map(item => item.name);

      return database.runBatch(batch => {
        listItems
          .filter(
            item => hasItemName(kitchenNames, item.name) && !hasItemName(namesToBuy, item.name),
          )
          .forEach(item => batch.delete(CART_ITEMS_COLLECTION, item.id));

        itemsToBuy(kitchenItems).forEach(kitchenItem => {
          const reason = kitchenItem.level === 'out' ? 'out' : 'low';
          const existingItem = listItems.find(item => item.id === kitchenItem.id);
          if (existingItem) {
            batch.update(CART_ITEMS_COLLECTION, existingItem.id, {
              reason,
              updatedAt: database.serverTime,
            });
            return;
          }
          batch.set(
            CART_ITEMS_COLLECTION,
            houseItemId(familyId, kitchenItem.name),
            newCartDocument(database, familyId, userId, {
              name: kitchenItem.name,
              category: kitchenItem.category,
              reason,
              isPicked: false,
              gettingById: null,
            }),
          );
        });
      });
    },

    markOut(input: MarkOutInput): Promise<void> {
      return database.runBatch(batch => markOutInBatch(batch, input));
    },

    claimItem(input: MarkOutInput): Promise<void> {
      return database.runBatch(batch => {
        markOutInBatch(batch, { ...input, gettingById: input.userId });
        addActivityToBatch(batch, {
          familyId: input.familyId,
          kind: 'handled',
          actorId: input.userId,
          text: `is getting the ${tidyItemName(input.name).toLocaleLowerCase()}`,
          detail: 'It is off your plate.',
        });
      });
    },

    leaveShop({ tripId, pickedItemIds }: LeaveShopInput): Promise<void> {
      return database.runBatch(batch => {
        pickedItemIds.forEach(itemId => {
          batch.update(CART_ITEMS_COLLECTION, itemId, {
            status: 'need',
            updatedAt: database.serverTime,
          });
        });
        finishTrip(batch, tripId);
      });
    },
  };
}
