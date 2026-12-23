import { useCallback, useMemo, useState } from 'react';

import { useQuery, useQueryClient } from '@tanstack/react-query';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import type { InventoryItem, RoomType, ItemRhythm, Room, RoomStateCounts } from '../domain';
import {
  ROOMS,
  countRoomStates,
  getNextState,
  searchInventoryItems,
  selectItemsInRoom,
  selectVisibleItems,
} from '../domain';
import {
  inventoryKeys,
  useHideItemMutation,
  inventoryItemsQueryOptions,
  useMoveItemToRoomMutation,
  useSetItemRhythmMutation,
  useSetItemStateMutation,
} from '../query';

const NO_ITEMS: InventoryItem[] = [];

export interface UseInventoryReturn {
  inventoryItems: InventoryItem[];
  rooms: Room[];
  isLoading: boolean;
  errorMessage: string | null;
  searchText: string;
  selectedRoom: RoomType | null;
  searchResults: InventoryItem[];
  roomItems: InventoryItem[];
  retry: () => void;
  setSearchText: (text: string) => void;
  setSelectedRoom: (room: RoomType | null) => void;
  cycleItemState: (itemId: string) => void;
  updateItemRoom: (itemId: string, room: RoomType) => void;
  updateItemRhythm: (itemId: string, rhythm: ItemRhythm) => void;
  hideItem: (itemId: string) => void;
  getRoomItemCount: (room: RoomType) => number;
  getRoomStateCounts: (room: RoomType) => RoomStateCounts;
}

export function useInventory(): UseInventoryReturn {
  const { familyId } = useCurrentSession();
  const queryClient = useQueryClient();

  const inventoryItemsQuery = useQuery(inventoryItemsQueryOptions(familyId));
  const { mutate: setItemState } = useSetItemStateMutation();
  const { mutate: moveItemToRoom } = useMoveItemToRoomMutation();
  const { mutate: setItemRhythm } = useSetItemRhythmMutation();
  const { mutate: hideInventoryItem } = useHideItemMutation();

  const [searchText, setSearchText] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);

  const inventoryItems = useMemo(
    () => selectVisibleItems(inventoryItemsQuery.data ?? NO_ITEMS),
    [inventoryItemsQuery.data],
  );

  const searchResults = useMemo(
    () => searchInventoryItems(inventoryItems, searchText),
    [inventoryItems, searchText],
  );

  const roomItems = useMemo(
    () => selectItemsInRoom(inventoryItems, selectedRoom),
    [inventoryItems, selectedRoom],
  );

  const getRoomItemCount = useCallback(
    (room: RoomType) => selectItemsInRoom(inventoryItems, room).length,
    [inventoryItems],
  );

  const getRoomStateCounts = useCallback(
    (room: RoomType) => countRoomStates(inventoryItems, room),
    [inventoryItems],
  );

  const cycleItemState = useCallback(
    (itemId: string) => {
      const latestItems =
        queryClient.getQueryData<InventoryItem[]>(inventoryKeys.items(familyId)) ?? NO_ITEMS;
      const item = latestItems.find(candidate => candidate.id === itemId);
      if (item) {
        setItemState({ itemId, state: getNextState(item.state) });
      }
    },
    [familyId, queryClient, setItemState],
  );

  const updateItemRoom = useCallback(
    (itemId: string, room: RoomType) => moveItemToRoom({ itemId, room }),
    [moveItemToRoom],
  );

  const updateItemRhythm = useCallback(
    (itemId: string, rhythm: ItemRhythm) => setItemRhythm({ itemId, rhythm }),
    [setItemRhythm],
  );

  const hideItem = useCallback((itemId: string) => hideInventoryItem(itemId), [hideInventoryItem]);

  const { refetch } = inventoryItemsQuery;
  const retry = useCallback(() => {
    refetch();
  }, [refetch]);

  return {
    inventoryItems,
    rooms: ROOMS,
    isLoading: inventoryItemsQuery.isPending,
    errorMessage: inventoryItemsQuery.error ? inventoryItemsQuery.error.message : null,
    searchText,
    selectedRoom,
    searchResults,
    roomItems,
    retry,
    setSearchText,
    setSelectedRoom,
    cycleItemState,
    updateItemRoom,
    updateItemRhythm,
    hideItem,
    getRoomItemCount,
    getRoomStateCounts,
  };
}
