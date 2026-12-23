import type { InventoryItem, InventoryState, RoomType } from './InventoryItem';

export interface RoomStateCounts {
  confident: number;
  low: number;
  out: number;
}

const NEXT_STATE: Record<InventoryState, InventoryState> = {
  confident: 'low',
  low: 'out',
  out: 'confident',
};

export function getNextState(currentState: InventoryState): InventoryState {
  return NEXT_STATE[currentState];
}

export function selectVisibleItems(items: InventoryItem[]): InventoryItem[] {
  return items.filter(item => !item.hidden);
}

export function selectItemsInRoom(items: InventoryItem[], room: RoomType | null): InventoryItem[] {
  if (!room) return [];
  return items.filter(item => item.room === room);
}

export function searchInventoryItems(items: InventoryItem[], searchText: string): InventoryItem[] {
  const normalizedSearchText = searchText.trim().toLowerCase();
  if (!normalizedSearchText) return [];

  return items.filter(item => item.name.toLowerCase().includes(normalizedSearchText));
}

export function countRoomStates(items: InventoryItem[], room: RoomType): RoomStateCounts {
  const counts: RoomStateCounts = { confident: 0, low: 0, out: 0 };

  selectItemsInRoom(items, room).forEach(item => {
    counts[item.state] += 1;
  });

  return counts;
}

export function sortByName(items: InventoryItem[]): InventoryItem[] {
  return [...items].sort((first, second) => first.name.localeCompare(second.name));
}
