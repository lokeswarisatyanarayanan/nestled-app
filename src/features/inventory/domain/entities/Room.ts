import type { RoomType } from './InventoryItem';

export interface Room {
  id: RoomType;
  name: string;
  icon: string;
}

export const ROOMS: Room[] = [
  { id: 'fridge', name: 'Fridge', icon: 'fridge-outline' },
  { id: 'pantry', name: 'Pantry', icon: 'food-variant' },
  { id: 'bathroom', name: 'Bathroom', icon: 'shower' },
  { id: 'cleaning', name: 'Cleaning', icon: 'spray-bottle' },
  { id: 'misc', name: 'Misc', icon: 'dots-horizontal' },
];

export const ROOM_ICONS: Record<RoomType, string> = {
  fridge: 'fridge-outline',
  pantry: 'food-variant',
  bathroom: 'shower',
  cleaning: 'spray-bottle',
  misc: 'dots-horizontal',
};
