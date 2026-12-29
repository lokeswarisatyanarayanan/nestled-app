import { hasItemName } from './itemNames';
import { itemsInTrolley, itemsToGet, sortOldestFirst, type ListItem } from './ListItem';

export const ONE_CARD_UP_TO = 6;
export const KINDS_UP_TO = 20;
export const OTHER_CATEGORY_HEADING = 'Other';

export const KINDS = ['Food', 'House', 'Pets', 'Everything else'] as const;
export type Kind = (typeof KINDS)[number];

const KIND_OF_CATEGORY: Record<string, Kind> = {
  'Fruits and Vegetables': 'Food',
  'Dairy and Meat': 'Food',
  Pantry: 'Food',
  'Sauces and Snacks': 'Food',
  Drinks: 'Food',
  Cleaning: 'House',
  'Bathroom and Health': 'House',
  Pets: 'Pets',
};

export function kindOfCategory(category: string | null): Kind {
  return (category ? KIND_OF_CATEGORY[category] : undefined) ?? 'Everything else';
}

export interface NamedSection<Item> {
  title: string;
  items: Item[];
}

interface Categorised {
  category: string | null;
}

export function sectionsByKind<Item extends Categorised>(items: Item[]): NamedSection<Item>[] {
  return KINDS.map(kind => ({
    title: kind as string,
    items: items.filter(item => kindOfCategory(item.category) === kind),
  })).filter(section => section.items.length > 0);
}

export function sectionsByCategory<Item extends Categorised>(
  items: Item[],
  categoryOrder: string[],
): NamedSection<Item>[] {
  const headingOf = (item: Item) =>
    item.category && categoryOrder.includes(item.category) ? item.category : OTHER_CATEGORY_HEADING;

  return [...categoryOrder, OTHER_CATEGORY_HEADING]
    .map(heading => ({ title: heading, items: items.filter(item => headingOf(item) === heading) }))
    .filter(section => section.items.length > 0);
}

interface ToGetInput {
  items: ListItem[];
  justAddedNames: string[];
  categoryOrder: string[];
  otherIsShopping: boolean;
}

export interface ToGetSections {
  justAdded: ListItem[];
  sections: NamedSection<ListItem>[];
  got: NamedSection<ListItem> | null;
}

export function toGetSections({
  items,
  justAddedNames,
  categoryOrder,
  otherIsShopping,
}: ToGetInput): ToGetSections {
  const left = sortOldestFirst(itemsToGet(items)).reverse();
  const justAdded = left.filter(item => hasItemName(justAddedNames, item.name));
  const rest = left.filter(item => !justAdded.includes(item));
  const got = itemsInTrolley(items);

  const sections = (): NamedSection<ListItem>[] => {
    if (rest.length === 0) return [];
    if (left.length > KINDS_UP_TO) return sectionsByCategory(rest, categoryOrder);
    if (left.length > ONE_CARD_UP_TO) return sectionsByKind(rest);
    return [{ title: justAdded.length > 0 ? 'To get' : `To get, ${rest.length}`, items: rest }];
  };

  return {
    justAdded,
    sections: sections(),
    got:
      got.length === 0
        ? null
        : { title: otherIsShopping ? 'In the trolley' : `Got, ${got.length}`, items: got },
  };
}

export function mainButtonLabel(boughtCount: number): string {
  return boughtCount > 0 ? `Finish, ${boughtCount} bought` : 'Start shopping';
}
