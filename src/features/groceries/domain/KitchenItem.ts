import type { Level } from './Level';

export interface KitchenItem {
  id: string;
  name: string;
  category: string | null;
  level: Level;
  lastBoughtAt: Date | null;
  updatedById: string | null;
  updatedAt: Date | null;
}

export function sortByName(items: KitchenItem[]): KitchenItem[] {
  return [...items].sort((first, second) => first.name.localeCompare(second.name));
}

export function namesAtLevel(items: KitchenItem[], level: Level): string[] {
  return sortByName(items)
    .filter(item => item.level === level)
    .map(item => item.name);
}
