export type ListReason = 'low' | 'out' | null;

export type ListItemStatus = 'need' | 'picked';

export interface ListItem {
  id: string;
  name: string;
  category: string | null;
  reason: ListReason;
  addedById: string;
  gettingById: string | null;
  isPicked: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export function sortOldestFirst(items: ListItem[]): ListItem[] {
  return [...items].sort(
    (first, second) =>
      (first.createdAt?.getTime() ?? 0) - (second.createdAt?.getTime() ?? 0) ||
      first.name.localeCompare(second.name),
  );
}

export function countPicked(items: ListItem[]): number {
  return items.filter(item => item.isPicked).length;
}

export function listAsMessage(items: ListItem[]): string {
  return ['To get:', ...items.map(item => `- ${item.name}`)].join('\n');
}
