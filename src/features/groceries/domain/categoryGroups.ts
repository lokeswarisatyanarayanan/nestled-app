export const OTHER_CATEGORY = 'Other';
export const HEADINGS_ABOVE_ITEM_COUNT = 10;

interface Categorised {
  name: string;
  category: string | null;
}

export interface CategoryGroup<Item> {
  heading: string | null;
  items: Item[];
}

function categoryPosition(category: string | null, categoryOrder: string[]): number {
  const position = category ? categoryOrder.indexOf(category) : -1;
  return position === -1 ? categoryOrder.length : position;
}

function headingOf(category: string | null, categoryOrder: string[]): string {
  return category && categoryOrder.includes(category) ? category : OTHER_CATEGORY;
}

export function sortByCategory<Item extends Categorised>(
  items: Item[],
  categoryOrder: string[],
): Item[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort(
      (first, second) =>
        categoryPosition(first.item.category, categoryOrder) -
          categoryPosition(second.item.category, categoryOrder) || first.index - second.index,
    )
    .map(entry => entry.item);
}

export function groupByCategory<Item extends Categorised>(
  items: Item[],
  categoryOrder: string[],
): CategoryGroup<Item>[] {
  const sortedItems = sortByCategory(items, categoryOrder);
  if (sortedItems.length <= HEADINGS_ABOVE_ITEM_COUNT) {
    return sortedItems.length > 0 ? [{ heading: null, items: sortedItems }] : [];
  }

  const groups: CategoryGroup<Item>[] = [];
  sortedItems.forEach(item => {
    const heading = headingOf(item.category, categoryOrder);
    const lastGroup = groups[groups.length - 1];
    if (lastGroup && lastGroup.heading === heading) {
      lastGroup.items.push(item);
      return;
    }
    groups.push({ heading, items: [item] });
  });
  return groups;
}
