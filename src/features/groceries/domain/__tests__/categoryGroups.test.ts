import { sortByCategory } from '../categoryGroups';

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
