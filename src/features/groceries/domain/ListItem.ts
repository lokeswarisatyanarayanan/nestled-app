export type ListReason = 'low' | 'out' | null;

export type ListItemStatus = 'need' | 'picked';

export const DEFAULT_QUANTITY = 1;

export interface ListItem {
  id: string;
  name: string;
  category: string | null;
  quantity: number;
  unit: string | null;
  memo: string | null;
  reason: ListReason;
  addedById: string;
  gettingById: string | null;
  isPicked: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export function quantityOrDefault(quantity: number | null | undefined): number {
  return typeof quantity === 'number' && quantity >= 1 ? Math.floor(quantity) : DEFAULT_QUANTITY;
}

export function textOrNothing(text: string | null | undefined): string | null {
  const tidied = (text ?? '').trim();
  return tidied === '' ? null : tidied;
}

export function quantityText(item: Pick<ListItem, 'quantity' | 'unit'>): string {
  if (item.unit) return `${item.quantity} ${item.unit}`;
  return item.quantity > 1 ? `${item.quantity}` : '';
}

export function sortOldestFirst(items: ListItem[]): ListItem[] {
  return [...items].sort(
    (first, second) =>
      (first.createdAt?.getTime() ?? 0) - (second.createdAt?.getTime() ?? 0) ||
      first.name.localeCompare(second.name),
  );
}

export function itemsToGet(items: ListItem[]): ListItem[] {
  return items.filter(item => !item.isPicked);
}

export function itemsInTrolley(items: ListItem[]): ListItem[] {
  return items.filter(item => item.isPicked);
}

export function namesToGetNewestFirst(items: ListItem[]): string[] {
  return sortOldestFirst(itemsToGet(items))
    .reverse()
    .map(item => item.name);
}

export function countToGet(items: ListItem[]): number {
  return itemsToGet(items).length;
}

export function countPicked(items: ListItem[]): number {
  return itemsInTrolley(items).length;
}

function messageLine(item: ListItem): string {
  const amount = quantityText(item);
  const details = [amount, item.memo].filter(Boolean).join(', ');
  return details ? `- ${item.name} (${details})` : `- ${item.name}`;
}

export function listAsMessage(items: ListItem[]): string {
  return ['To get:', ...itemsToGet(items).map(messageLine)].join('\n');
}
