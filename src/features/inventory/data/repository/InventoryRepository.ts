import { database } from '@/library/database/database';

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
    lastBoughtAt: doc.lastBoughtAt,
    hidden: doc.hidden,
  };
}

function updateItem(itemId: string, changes: Partial<FirestoreInventoryItem>): Promise<void> {
  return database.updateDocument(INVENTORY_ITEMS_COLLECTION, itemId, {
    ...changes,
    updatedAt: database.serverTime,
  });
}

export const inventoryRepository: IInventoryRepository = {
  subscribeToItems(familyId, onData, onError) {
    return database.subscribeToQuery<FirestoreInventoryItem>(
      INVENTORY_ITEMS_COLLECTION,
      [{ field: 'familyId', equals: familyId }],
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
