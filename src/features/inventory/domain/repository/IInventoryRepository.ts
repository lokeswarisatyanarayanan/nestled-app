import type { InventoryItem, InventoryState, RoomType, ItemRhythm } from '../entities';

export type StopListening = () => void;

export type OnData<T> = (data: T) => void;

export type OnError = (error: Error) => void;

export interface IInventoryRepository {
  subscribeToItems(
    familyId: string,
    onData: OnData<InventoryItem[]>,
    onError: OnError,
  ): StopListening;
  updateItemState(itemId: string, state: InventoryState): Promise<void>;
  updateItemRoom(itemId: string, room: RoomType): Promise<void>;
  updateItemRhythm(itemId: string, rhythm: ItemRhythm): Promise<void>;
  hideItem(itemId: string): Promise<void>;
}
