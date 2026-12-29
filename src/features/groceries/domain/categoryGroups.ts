interface Categorised {
  name: string;
  category: string | null;
}

function categoryPosition(category: string | null, categoryOrder: string[]): number {
  const position = category ? categoryOrder.indexOf(category) : -1;
  return position === -1 ? categoryOrder.length : position;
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
