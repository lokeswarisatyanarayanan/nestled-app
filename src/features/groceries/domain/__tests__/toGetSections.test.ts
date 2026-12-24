import type { ListItem } from '../ListItem';
import {
  kindOfCategory,
  mainButtonLabel,
  sectionsByCategory,
  sectionsByKind,
  toGetSections,
} from '../toGetSections';

const CATEGORY_ORDER = ['Fruits and Vegetables', 'Pantry', 'Cleaning', 'Pets'];

function listItem(name: string, overrides: Partial<ListItem> = {}): ListItem {
  return {
    id: name,
    name,
    category: 'Pantry',
    quantity: 1,
    unit: null,
    memo: null,
    reason: null,
    addedById: 'mara',
    gettingById: null,
    isPicked: false,
    createdAt: new Date(2026, 0, 1),
    updatedAt: null,
    ...overrides,
  };
}

function manyItems(count: number, overrides: (index: number) => Partial<ListItem> = () => ({})) {
  return Array.from({ length: count }, (_, index) =>
    listItem(`Item ${index}`, { createdAt: new Date(2026, 0, 1, 0, index), ...overrides(index) }),
  );
}

function sectionsFor(items: ListItem[], justAddedNames: string[] = [], otherIsShopping = false) {
  return toGetSections({ items, justAddedNames, categoryOrder: CATEGORY_ORDER, otherIsShopping });
}

describe('to get', () => {
  it('keeps up to six things in one card, newest first, with the count', () => {
    const result = sectionsFor(manyItems(6));

    expect(result.sections).toHaveLength(1);
    expect(result.sections[0]?.title).toBe('To get, 6');
    expect(result.sections[0]?.items[0]?.name).toBe('Item 5');
  });

  it('groups seven to twenty into food, house, pets and everything else', () => {
    const categories = ['Pantry', 'Cleaning', 'Pets', null];
    const result = sectionsFor(
      manyItems(8, index => ({ category: categories[index % 4] ?? null })),
    );

    expect(result.sections.map(section => section.title)).toEqual([
      'Food',
      'House',
      'Pets',
      'Everything else',
    ]);
  });

  it('groups more than twenty by category, in the master order', () => {
    const categories = ['Pets', 'Pantry', 'Somewhere new'];
    const result = sectionsFor(
      manyItems(21, index => ({ category: categories[index % 3] ?? null })),
    );

    expect(result.sections.map(section => section.title)).toEqual(['Pantry', 'Pets', 'Other']);
  });

  it('puts what was just added in its own section on top', () => {
    const result = sectionsFor(manyItems(4), ['item 3', 'Item 1']);

    expect(result.justAdded.map(item => item.name)).toEqual(['Item 3', 'Item 1']);
    expect(result.sections[0]).toMatchObject({ title: 'To get' });
    expect(result.sections[0]?.items.map(item => item.name)).toEqual(['Item 2', 'Item 0']);
  });

  it('gives what is ticked its own section with the count', () => {
    const items = [listItem('Milk', { isPicked: true }), listItem('Bread')];

    expect(sectionsFor(items).got).toMatchObject({ title: 'Got, 1' });
    expect(sectionsFor(items, [], true).got).toMatchObject({ title: 'In the trolley' });
    expect(sectionsFor([listItem('Bread')]).got).toBeNull();
  });

  it('never shows a ticked thing under to get', () => {
    const result = sectionsFor([listItem('Milk', { isPicked: true })]);

    expect(result.sections).toEqual([]);
    expect(result.justAdded).toEqual([]);
  });

  it('says start shopping, or finish once something is ticked', () => {
    expect(mainButtonLabel(0)).toBe('Start shopping');
    expect(mainButtonLabel(2)).toBe('Finish, 2 bought');
  });
});

describe('kinds and categories', () => {
  it('knows which kind a category belongs to', () => {
    expect(kindOfCategory('Drinks')).toBe('Food');
    expect(kindOfCategory('Bathroom and Health')).toBe('House');
    expect(kindOfCategory('Pets')).toBe('Pets');
    expect(kindOfCategory(null)).toBe('Everything else');
  });

  it('leaves out a kind or category with nothing in it', () => {
    const items = [{ category: 'Pets' }];

    expect(sectionsByKind(items).map(section => section.title)).toEqual(['Pets']);
    expect(sectionsByCategory(items, CATEGORY_ORDER).map(section => section.title)).toEqual([
      'Pets',
    ]);
  });
});
