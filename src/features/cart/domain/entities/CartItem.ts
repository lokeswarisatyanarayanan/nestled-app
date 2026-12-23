export interface CartMember {
  id: string;
  name: string;
  initials: string;
  color: string;
  isAppUser?: boolean;
}

export type CartItemStatus = 'need' | 'picked_up' | 'not_available';

export interface CartItem {
  id: string;
  groceryItemId: string;
  name: string;
  iconUrl: string;
  quantity: number;
  addedById: string;
  addedBy?: CartMember;
  category: string;
  note?: string;
  isOnline?: boolean;
  assignedToId?: string;
  assignedTo?: CartMember;
  status: CartItemStatus;
  familyId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartSection {
  category: string;
  icon: string;
  items: CartItem[];
}

export const CATEGORY_ICONS: Record<string, string> = {
  Dairy: 'cow',
  Produce: 'fruit-watermelon',
  Bakery: 'bread-slice',
  Pantry: 'food-variant',
  Beverages: 'cup',
  Frozen: 'snowflake',
  Meat: 'food-steak',
};

export function groupByCategory(items: CartItem[]): CartSection[] {
  const groups = items.reduce(
    (acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    },
    {} as Record<string, CartItem[]>,
  );

  return Object.entries(groups).map(([category, categoryItems]) => {
    // Sort items: need first, then not_available, then picked_up at bottom
    const sortedItems = [...categoryItems].sort((a, b) => {
      const order = { need: 0, not_available: 1, picked_up: 2 };
      return order[a.status] - order[b.status];
    });

    return {
      category,
      icon: CATEGORY_ICONS[category] || 'food',
      items: sortedItems,
    };
  });
}
