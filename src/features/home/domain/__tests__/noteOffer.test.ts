import { itemToOffer, offerLabel } from '../noteOffer';

const findItemInText = (text: string, names: string[]) =>
  names.find(name => text.toLowerCase().includes(name.toLowerCase())) ?? null;

const base = {
  itemNames: ['Coffee', 'Milk'],
  namesIAmGetting: [],
  findItemInText,
};

describe('offer from the newest note', () => {
  it('offers to get the item their newest note names', () => {
    const item = itemToOffer({
      ...base,
      newestNote: { text: 'Finished the coffee, sorry.', isMine: false },
    });

    expect(item).toBe('Coffee');
    expect(offerLabel('Coffee')).toBe('I will get coffee');
  });

  it('offers nothing for your own note', () => {
    expect(
      itemToOffer({ ...base, newestNote: { text: 'Finished the coffee.', isMine: true } }),
    ).toBeNull();
  });

  it('offers nothing when the note names no item or there is no note', () => {
    expect(
      itemToOffer({ ...base, newestNote: { text: 'Plumber comes at ten.', isMine: false } }),
    ).toBeNull();
    expect(itemToOffer({ ...base, newestNote: null })).toBeNull();
  });

  it('offers nothing once you are already getting it', () => {
    expect(
      itemToOffer({
        ...base,
        namesIAmGetting: ['coffee'],
        newestNote: { text: 'Finished the coffee, sorry.', isMine: false },
      }),
    ).toBeNull();
  });
});
