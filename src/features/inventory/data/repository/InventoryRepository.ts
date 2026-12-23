import {
  queryHelpers,
  subscribeToQuery,
  toDate,
  updateDocument,
} from '@/library/firebase/firestore';

import type {
  InventoryItem,
  InventoryState,
  RoomType,
  ItemRhythm,
  IInventoryRepository,
} from '../../domain';
import { sortByName } from '../../domain';

const INVENTORY_ITEMS_COLLECTION = 'inventoryItems';

interface FirestoreInventoryItem {
  name: string;
  iconUrl?: string;
  room: RoomType;
  state: InventoryState;
  rhythm?: ItemRhythm;
  lastBoughtAt?: Date;
  hidden?: boolean;
  familyId: string;
}

function mapInventoryItem(doc: FirestoreInventoryItem & { id: string }): InventoryItem {
  return {
    id: doc.id,
    name: doc.name,
    iconUrl: doc.iconUrl ?? '',
    room: doc.room,
    state: doc.state,
    rhythm: doc.rhythm,
    lastBoughtAt: doc.lastBoughtAt ? toDate(doc.lastBoughtAt) : undefined,
    hidden: doc.hidden,
  };
}

function updateItem(itemId: string, changes: Partial<FirestoreInventoryItem>): Promise<void> {
  return updateDocument(INVENTORY_ITEMS_COLLECTION, itemId, {
    ...changes,
    updatedAt: new Date(),
  });
}

export const inventoryRepository: IInventoryRepository = {
  subscribeToItems(familyId, onData, onError) {
    return subscribeToQuery<FirestoreInventoryItem>(
      INVENTORY_ITEMS_COLLECTION,
      [queryHelpers.where('familyId', '==', familyId)],
      documents => onData(sortByName(documents.map(mapInventoryItem))),
      onError,
    );
  },

  updateItemState(itemId, state) {
    return updateItem(itemId, { state });
  },

  updateItemRoom(itemId, room) {
    return updateItem(itemId, { room });
  },

  updateItemRhythm(itemId, rhythm) {
    return updateItem(itemId, { rhythm });
  },

  hideItem(itemId) {
    return updateItem(itemId, { hidden: true });
  },
};
