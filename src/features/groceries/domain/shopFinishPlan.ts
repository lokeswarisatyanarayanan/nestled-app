import { itemsInTrolley, itemsToGet, type ListItem } from './ListItem';

export interface ShopFinishPlan {
  boughtItems: ListItem[];
  stayingItems: ListItem[];
}

export function planShopFinish(items: ListItem[]): ShopFinishPlan {
  return { boughtItems: itemsInTrolley(items), stayingItems: itemsToGet(items) };
}

export function leavingEndsTheShop(items: ListItem[]): boolean {
  return itemsInTrolley(items).length === 0;
}
