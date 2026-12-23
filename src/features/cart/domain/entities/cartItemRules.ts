import type { CartItem, CartItemStatus, CartMember } from './CartItem';

export function attachMembers(items: CartItem[], members: CartMember[]): CartItem[] {
  const membersById = new Map(members.map(member => [member.id, member]));

  return items.map(item => ({
    ...item,
    addedBy: membersById.get(item.addedById),
    assignedTo: item.assignedToId ? membersById.get(item.assignedToId) : undefined,
  }));
}

export function sortNewestFirst(items: CartItem[]): CartItem[] {
  return [...items].sort((first, second) => second.createdAt.getTime() - first.createdAt.getTime());
}

export function findItemStillNeeded(
  items: CartItem[],
  groceryItemId: string,
): CartItem | undefined {
  return items.find(item => item.groceryItemId === groceryItemId && item.status === 'need');
}

export function countTotalQuantity(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function selectPickedUpItems(items: CartItem[]): CartItem[] {
  return items.filter(item => item.status === 'picked_up');
}

export function toggleStatus(current: CartItemStatus, target: CartItemStatus): CartItemStatus {
  return current === target ? 'need' : target;
}

export interface NeededCartEntry {
  cartItemId: string;
  quantity: number;
}

export function mapNeededEntriesByGroceryItemId(items: CartItem[]): Map<string, NeededCartEntry> {
  const entriesByGroceryItemId = new Map<string, NeededCartEntry>();

  items.forEach(item => {
    if (item.status !== 'need') return;

    const existingEntry = entriesByGroceryItemId.get(item.groceryItemId);
    entriesByGroceryItemId.set(item.groceryItemId, {
      cartItemId: item.id,
      quantity: (existingEntry?.quantity ?? 0) + item.quantity,
    });
  });

  return entriesByGroceryItemId;
}
