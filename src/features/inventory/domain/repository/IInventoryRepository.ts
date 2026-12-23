import type { InventoryItem, InventoryState, RoomType, ItemRhythm } from '../entities';

export interface IInventoryRepository {
  getItems(): Promise<InventoryItem[]>;
  updateItemState(itemId: string, state: InventoryState): Promise<void>;
  updateItemRoom(itemId: string, room: RoomType): Promise<void>;
  updateItemRhythm(itemId: string, rhythm: ItemRhythm): Promise<void>;
  hideItem(itemId: string): Promise<void>;
}
