import { groupByCategory, sortByCategory } from '../categoryGroups';

const ORDER = ['Fruits and Vegetables', 'Dairy and Meat', 'Pantry'];

const item = (name: string, category: string | null) => ({ name, category });

describe('sortByCategory', () => {
  it('follows the category order and keeps the order inside a category', () => {
    const sorted = sortByCategory(
      [
        item('Rice', 'Pantry'),
        item('Birthday candles', null),
        item('Milk', 'Dairy and Meat'),
        item('Bread', 'Pantry'),
        item('Onion', 'Fruits and Vegetables'),
      ],
      ORDER,
    );

    expect(sorted.map(entry => entry.name)).toEqual([
      'Onion',
      'Milk',
      'Rice',
      'Bread',
      'Birthday candles',
    ]);
  });
});

describe('groupByCategory', () => {
  const many = (count: number) =>
    Array.from({ length: count }, (_, index) => item(`Thing ${index}`, ORDER[index % 3]));

  it('shows no headings for ten items or fewer', () => {
    const groups = groupByCategory(many(10), ORDER);

    expect(groups).toHaveLength(1);
    expect(groups[0].heading).toBeNull();
    expect(groups[0].items).toHaveLength(10);
  });

  it('shows a heading for each category above ten items', () => {
    const groups = groupByCategory([...many(10), item('Birthday candles', null)], ORDER);

    expect(groups.map(group => group.heading)).toEqual([
      'Fruits and Vegetables',
      'Dairy and Meat',
      'Pantry',
      'Other',
    ]);
    expect(groups.map(group => group.items.length)).toEqual([4, 3, 3, 1]);
  });

  it('gives nothing back for an empty list', () => {
    expect(groupByCategory([], ORDER)).toEqual([]);
  });
});
