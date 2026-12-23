export type InventoryState = 'confident' | 'low' | 'out';

export type RoomType = 'fridge' | 'pantry' | 'bathroom' | 'cleaning' | 'misc';

export type ItemRhythm = 'weekly' | 'monthly' | 'occasionally';

export interface InventoryItem {
  id: string;
  name: string;
  iconUrl: string;
  room: RoomType;
  state: InventoryState;
  rhythm?: ItemRhythm;
  lastBoughtAt?: Date;
  hidden?: boolean;
}
