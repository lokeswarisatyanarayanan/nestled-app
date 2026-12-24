import { changedItemDetails } from '../itemDetails';

describe('changedItemDetails', () => {
  const milk = { quantity: 2, memo: 'Blue packet' };

  it('is nothing when the sheet was left as it was opened', () => {
    expect(changedItemDetails(milk, { quantity: 2, memo: 'Blue packet ' })).toBeNull();
  });

  it('holds only what changed, so Cancel can throw it away', () => {
    expect(changedItemDetails(milk, { quantity: 3, memo: 'Blue packet' })).toEqual({ quantity: 3 });
    expect(changedItemDetails(milk, { quantity: 2, memo: 'Red one' })).toEqual({ memo: 'Red one' });
  });

  it('treats a missing memo as empty', () => {
    expect(changedItemDetails({ quantity: 1, memo: null }, { quantity: 1, memo: '' })).toBeNull();
  });
});
