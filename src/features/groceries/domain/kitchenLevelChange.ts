import type { Level } from './Level';
import type { ListItem, ListReason } from './ListItem';

export type PressedKitchenLevel = 'low' | 'out' | null;

export type ListChange =
  | { kind: 'add'; reason: 'low' | 'out' }
  | { kind: 'setReason'; reason: 'low' | 'out' }
  | { kind: 'remove' }
  | { kind: 'leave' };

export function levelFromPressed(pressed: PressedKitchenLevel): Level {
  return pressed ?? 'plenty';
}

export function pressedFromLevel(level: Level | null | undefined): PressedKitchenLevel {
  return level === 'low' || level === 'out' ? level : null;
}

export function wasPutThereByTheKitchen(reason: ListReason): boolean {
  return reason !== null;
}

export function listChangeForLevel(
  pressed: PressedKitchenLevel,
  listItem: Pick<ListItem, 'reason'> | null,
): ListChange {
  if (pressed) {
    if (!listItem) return { kind: 'add', reason: pressed };
    return listItem.reason === pressed ? { kind: 'leave' } : { kind: 'setReason', reason: pressed };
  }
  if (listItem && wasPutThereByTheKitchen(listItem.reason)) return { kind: 'remove' };
  return { kind: 'leave' };
}
