import type { MasterList } from '../MasterItem';
import { buildPickerGroups } from '../pickerGroups';

const MASTER_LIST: MasterList = {
  categories: [
    { id: 'pantry', name: 'Pantry', order: 0 },
    { id: 'dairy', name: 'Dairy and fridge', order: 1 },
  ],
  items: [
    { id: 'coffee', name: 'Coffee beans', category: 'Pantry', categoryId: 'pantry' },
    { id: 'rice', name: 'Rice', category: 'Pantry', categoryId: 'pantry' },
    { id: 'milk', name: 'Milk', category: 'Dairy and fridge', categoryId: 'dairy' },
  ],
};

const build = (input: Partial<Parameters<typeof buildPickerGroups>[0]>) =>
  buildPickerGroups({
    query: '',
    masterList: MASTER_LIST,
    ownNames: [],
    pickedNames: [],
    hiddenNames: [],
    ...input,
  });

describe('buildPickerGroups', () => {
  it('puts the house’s own items first, then the master list, without repeats', () => {
    const { groups } = build({ ownNames: ['Birthday candles', 'rice', 'birthday candles'] });

    expect(groups.map(group => group.name)).toEqual(['Your own', 'Pantry', 'Dairy and fridge']);
    expect(groups[0].itemNames).toEqual(['Birthday candles']);
    expect(groups[1].itemNames).toEqual(['Coffee beans', 'Rice']);
  });

  it('still shows items whose category id matches nothing, under their category name', () => {
    const { groups } = build({
      masterList: {
        categories: [{ id: 'abc123', name: 'Pantry', order: 0 }],
        items: [
          { id: 'rice', name: 'Rice', category: 'pantry', categoryId: 'pantry' },
          { id: 'milk', name: 'Milk', category: 'Dairy', categoryId: 'dairy' },
          { id: 'soap', name: 'Soap', category: '', categoryId: '' },
        ],
      },
    });

    expect(groups).toEqual([
      { name: 'Pantry', itemNames: ['Rice'] },
      { name: 'Dairy', itemNames: ['Milk'] },
      { name: 'Everything else', itemNames: ['Soap'] },
    ]);
  });

  it('shows the items even when no categories arrived', () => {
    const { groups } = build({
      query: 'mil',
      masterList: { categories: [], items: MASTER_LIST.items },
    });

    expect(groups).toEqual([{ name: 'Dairy and fridge', itemNames: ['Milk'] }]);
  });

  it('hides what is already there and filters by what was typed', () => {
    const { groups } = build({ query: 'ri', hiddenNames: ['Milk'] });

    expect(groups).toEqual([{ name: 'Pantry', itemNames: ['Rice'] }]);
  });

  it('offers to add what was typed when nothing has that name', () => {
    expect(build({ query: ' birthday  candles ' }).nameToAdd).toBe('Birthday candles');
    expect(build({ query: 'RICE' }).nameToAdd).toBeNull();
    expect(build({ query: 'milk', hiddenNames: ['Milk'] }).nameToAdd).toBeNull();
    expect(build({ query: '' }).nameToAdd).toBeNull();
  });

  it('keeps a typed pick visible while searching for something else', () => {
    const { groups } = build({ query: 'rice', pickedNames: ['Birthday candles'] });

    expect(groups[0]).toEqual({ name: 'Your own', itemNames: ['Birthday candles'] });
  });
});
