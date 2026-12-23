import { useCallback, useEffect, useMemo, useState } from 'react';

import { useAppStore } from '@src/state';

import type { InventoryItem, RoomType, ItemRhythm, Room } from '../domain';
import { ROOMS } from '../domain';

export interface RoomStateCounts {
  confident: number;
  low: number;
  out: number;
}

export interface UseInventoryReturn {
  inventoryItems: InventoryItem[];
  rooms: Room[];
  isLoading: boolean;
  error: string | null;
  searchText: string;
  selectedRoom: RoomType | null;
  searchResults: InventoryItem[];
  roomItems: InventoryItem[];
  setSearchText: (text: string) => void;
  setSelectedRoom: (room: RoomType | null) => void;
  cycleItemState: (itemId: string) => void;
  updateItemRoom: (itemId: string, room: RoomType) => void;
  updateItemRhythm: (itemId: string, rhythm: ItemRhythm) => void;
  hideItem: (itemId: string) => void;
  clearError: () => void;
  getRoomItemCount: (room: RoomType) => number;
  getRoomLowCount: (room: RoomType) => number;
  getRoomStateCounts: (room: RoomType) => RoomStateCounts;
}

export function useInventory(): UseInventoryReturn {
  const inventoryItems = useAppStore(state => state.inventory.inventoryItems);
  const isLoading = useAppStore(state => state.inventory.isLoading);
  const error = useAppStore(state => state.inventory.error);
  const fetchInventoryItems = useAppStore(state => state.inventory.fetchInventoryItems);
  const cycleItemState = useAppStore(state => state.inventory.cycleItemState);
  const updateItemRoom = useAppStore(state => state.inventory.updateItemRoom);
  const updateItemRhythm = useAppStore(state => state.inventory.updateItemRhythm);
  const hideItem = useAppStore(state => state.inventory.hideItem);
  const clearError = useAppStore(state => state.inventory.clearError);

  const [searchText, setSearchText] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);

  useEffect(() => {
    fetchInventoryItems();
  }, [fetchInventoryItems]);

  const visibleItems = useMemo(() => {
    return inventoryItems.filter(item => !item.hidden);
  }, [inventoryItems]);

  const searchResults = useMemo(() => {
    const normalized = searchText.trim().toLowerCase();
    if (!normalized) return [];

    return visibleItems.filter(item => {
      const nameMatch = item.name.toLowerCase().includes(normalized);
      // Forgiving search: also match partial words
      const words = item.name.toLowerCase().split(' ');
      const partialMatch = words.some(word => word.startsWith(normalized));
      return nameMatch || partialMatch;
    });
  }, [visibleItems, searchText]);

  const roomItems = useMemo(() => {
    if (!selectedRoom) return [];
    return visibleItems.filter(item => item.room === selectedRoom);
  }, [visibleItems, selectedRoom]);

  const getRoomItemCount = useCallback(
    (room: RoomType): number => {
      return visibleItems.filter(item => item.room === room).length;
    },
    [visibleItems],
  );

  const getRoomLowCount = useCallback(
    (room: RoomType): number => {
      return visibleItems.filter(
        item => item.room === room && (item.state === 'low' || item.state === 'out'),
      ).length;
    },
    [visibleItems],
  );

  const getRoomStateCounts = useCallback(
    (room: RoomType): RoomStateCounts => {
      const roomItems = visibleItems.filter(item => item.room === room);
      return {
        confident: roomItems.filter(item => item.state === 'confident').length,
        low: roomItems.filter(item => item.state === 'low').length,
        out: roomItems.filter(item => item.state === 'out').length,
      };
    },
    [visibleItems],
  );

  return {
    inventoryItems: visibleItems,
    rooms: ROOMS,
    isLoading,
    error,
    searchText,
    selectedRoom,
    searchResults,
    roomItems,
    setSearchText,
    setSelectedRoom,
    cycleItemState,
    updateItemRoom,
    updateItemRhythm,
    hideItem,
    clearError,
    getRoomItemCount,
    getRoomLowCount,
    getRoomStateCounts,
  };
}
