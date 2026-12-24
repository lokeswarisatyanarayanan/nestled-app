import { needsBuying, type Level } from './Level';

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

export function itemsToBuy(items: KitchenItem[]): KitchenItem[] {
  return items.filter(item => needsBuying(item.level));
}

export function namesAtLevel(items: KitchenItem[], level: Level): string[] {
  return sortByName(items)
    .filter(item => item.level === level)
    .map(item => item.name);
}

export function countRunningOut(items: KitchenItem[]): number {
  return itemsToBuy(items).length;
}
