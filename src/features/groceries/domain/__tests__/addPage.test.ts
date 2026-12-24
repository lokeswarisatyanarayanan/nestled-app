import {
  addedHeading,
  addPageRows,
  addTargetFrom,
  leaveWordFor,
  newestNamesLine,
  oftenBoughtFor,
  withNewestFirst,
  withoutName,
} from '../addPage';

const MASTER_NAMES = ['Milk', 'Millet', 'Bread', 'Rice', 'Eggs', 'Tea', 'Salt', 'Oil'];

describe('the add page', () => {
  it('opens for the list unless told kitchen or shop', () => {
    expect(addTargetFrom(undefined)).toBe('list');
    expect(addTargetFrom('nonsense')).toBe('list');
    expect(addTargetFrom('kitchen')).toBe('kitchen');
    expect(addTargetFrom('shop')).toBe('shop');
  });

  it('says Cancel until something was added, then Done', () => {
    expect(leaveWordFor(0)).toBe('Cancel');
    expect(leaveWordFor(2)).toBe('Done');
  });

  it('counts what was added in the heading', () => {
    expect(addedHeading(1)).toBe('Added');
    expect(addedHeading(3)).toBe('Added, 3');
  });

  it('keeps the newest add on top without repeating a name', () => {
    expect(withNewestFirst(['Bread', 'Milk'], 'milk')).toEqual(['milk', 'Bread']);
    expect(withoutName(['Bread', 'Milk'], 'bread')).toEqual(['Milk']);
  });

  it('offers a match to add, and says where one already is', () => {
    const rows = addPageRows({
      query: 'mil',
      masterNames: MASTER_NAMES,
      existingNames: ['Milk'],
      target: 'list',
    });

    expect(rows.find(row => row.title === 'Milk')).toMatchObject({
      nameToAdd: null,
      alreadyThere: 'On the list',
    });
    expect(rows.find(row => row.title === 'Millet')).toMatchObject({
      nameToAdd: 'Millet',
      alreadyThere: null,
    });
    expect(rows.at(-1)?.title).toBe('Add “Mil”');
  });

  it('says In the kitchen when adding to the kitchen', () => {
    const rows = addPageRows({
      query: 'milk',
      masterNames: MASTER_NAMES,
      existingNames: ['Milk'],
      target: 'kitchen',
    });

    expect(rows[0]).toMatchObject({ title: 'Milk', alreadyThere: 'In the kitchen' });
    expect(rows.some(row => row.title.startsWith('Add “'))).toBe(false);
  });

  it('suggests at most six things you keep that are not on the list', () => {
    const often = oftenBoughtFor({
      target: 'list',
      masterNames: MASTER_NAMES,
      kitchenNames: MASTER_NAMES,
      listNames: ['Milk'],
    });

    expect(often).toHaveLength(6);
    expect(often).not.toContain('Milk');
  });

  it('suggests from the master list for the kitchen, without what is kept', () => {
    const often = oftenBoughtFor({
      target: 'kitchen',
      masterNames: MASTER_NAMES,
      kitchenNames: ['Milk', 'Bread'],
      listNames: [],
    });

    expect(often.slice(0, 2)).toEqual(['Millet', 'Rice']);
  });

  it('names the newest two and counts the rest', () => {
    expect(newestNamesLine([])).toBe('');
    expect(newestNamesLine(['Bread'])).toBe('Bread');
    expect(newestNamesLine(['Candles', 'Bread'])).toBe('Candles and Bread');
    expect(newestNamesLine(['Candles', 'Bread', 'Milk', 'Tea', 'Rice'])).toBe(
      'Candles, Bread and 3 more',
    );
  });
});
