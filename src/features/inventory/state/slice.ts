import type { CreateSlice } from '@src/library/state';
import type { AppState } from '@src/state/createSlices';

import { inventoryRepository } from '../data';
import type { InventoryItem, InventoryState, RoomType, ItemRhythm } from '../domain';

export interface InventorySlice {
  inventoryItems: InventoryItem[];
  isLoading: boolean;
  error: string | null;
  fetchInventoryItems: () => Promise<void>;
  cycleItemState: (itemId: string) => void;
  updateItemRoom: (itemId: string, room: RoomType) => void;
  updateItemRhythm: (itemId: string, rhythm: ItemRhythm) => void;
  hideItem: (itemId: string) => void;
  clearError: () => void;
}

function getNextState(currentState: InventoryState): InventoryState {
  switch (currentState) {
    case 'confident':
      return 'low';
    case 'low':
      return 'out';
    case 'out':
      return 'confident';
  }
}

export const createInventorySlice: CreateSlice<InventorySlice, AppState> = (set, get) => ({
  inventoryItems: [],
  isLoading: false,
  error: null,

  clearError: () => {
    set(state => {
      state.inventory.error = null;
    });
  },

  fetchInventoryItems: async () => {
    set(state => {
      state.inventory.isLoading = true;
      state.inventory.error = null;
    });

    try {
      const items = await inventoryRepository.getItems();
      set(state => {
        state.inventory.inventoryItems = items;
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to load inventory';
      set(state => {
        state.inventory.error = message;
      });
    } finally {
      set(state => {
        state.inventory.isLoading = false;
      });
    }
  },

  cycleItemState: (itemId: string) => {
    const item = get().inventory.inventoryItems.find(i => i.id === itemId);
    if (!item) return;

    const nextState = getNextState(item.state);

    set(state => {
      const itemIndex = state.inventory.inventoryItems.findIndex(i => i.id === itemId);
      if (itemIndex !== -1) {
        state.inventory.inventoryItems[itemIndex].state = nextState;
      }
    });

    // Fire and forget - update backend
    inventoryRepository.updateItemState(itemId, nextState);
  },

  updateItemRoom: (itemId: string, room: RoomType) => {
    set(state => {
      const itemIndex = state.inventory.inventoryItems.findIndex(i => i.id === itemId);
      if (itemIndex !== -1) {
        state.inventory.inventoryItems[itemIndex].room = room;
      }
    });

    inventoryRepository.updateItemRoom(itemId, room);
  },

  updateItemRhythm: (itemId: string, rhythm: ItemRhythm) => {
    set(state => {
      const itemIndex = state.inventory.inventoryItems.findIndex(i => i.id === itemId);
      if (itemIndex !== -1) {
        state.inventory.inventoryItems[itemIndex].rhythm = rhythm;
      }
    });

    inventoryRepository.updateItemRhythm(itemId, rhythm);
  },

  hideItem: (itemId: string) => {
    set(state => {
      const itemIndex = state.inventory.inventoryItems.findIndex(i => i.id === itemId);
      if (itemIndex !== -1) {
        state.inventory.inventoryItems[itemIndex].hidden = true;
      }
    });

    inventoryRepository.hideItem(itemId);
  },
});
