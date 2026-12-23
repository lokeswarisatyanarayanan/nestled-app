import { hasItemName } from './itemNames';
import type { ListItem } from './ListItem';

export interface PutAwayPlan {
  boughtItems: ListItem[];
  itemsBackToPlenty: ListItem[];
  itemsStayingOnList: ListItem[];
}

export function planPutAway(
  listItems: ListItem[],
  tickedIds: string[],
  kitchenNames: string[],
): PutAwayPlan {
  const boughtItems = listItems.filter(item => tickedIds.includes(item.id));

  return {
    boughtItems,
    itemsBackToPlenty: boughtItems.filter(
      item => item.reason !== null || hasItemName(kitchenNames, item.name),
    ),
    itemsStayingOnList: listItems.filter(item => !tickedIds.includes(item.id)),
  };
}
