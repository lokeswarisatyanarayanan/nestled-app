import {
  addFieldLabel,
  boardSections,
  kitchenValue,
  moneyValue,
  shoppingListValue,
  greetingLineFor,
  settleToAnswerTitle,
  showsTapeBand,
} from '../homeRows';

describe('home rows', () => {
  it('words the shopping list row', () => {
    expect(shoppingListValue({ toGet: 5, shopperName: null })).toBe('5 to get');
    expect(shoppingListValue({ toGet: 0, shopperName: null })).toBe('Empty');
    expect(shoppingListValue({ toGet: 5, shopperName: 'Dev' })).toBe('Dev is there');
  });

  it('words the kitchen row', () => {
    expect(kitchenValue(4)).toBe('4 running out');
    expect(kitchenValue(0)).toBe('All fine');
  });

  it('words the money row in rupees', () => {
    expect(moneyValue('theyOwe', 128000, 'Dev')).toBe('Dev owes ₹1,280');
    expect(moneyValue('youOwe', 128000, 'Dev')).toBe('You owe ₹1,280');
    expect(moneyValue('even', 0, 'Dev')).toBe('Nobody owes');
  });

  it('labels the add field for whoever is at the shop', () => {
    expect(addFieldLabel(null)).toBe('Add to the list');
    expect(addFieldLabel('Dev')).toBe('Add before Dev pays');
  });
});

describe('home layout', () => {
  it('puts notes first when both people are in the house', () => {
    expect(boardSections({ isAlone: false, settleIsWaiting: false })).toEqual(['note', 'list']);
  });

  it('puts notes below the rows while you are alone', () => {
    expect(boardSections({ isAlone: true, settleIsWaiting: false })).toEqual([
      'solo',
      'list',
      'note',
    ]);
  });

  it('shows the needs you box only while a settle request waits', () => {
    expect(boardSections({ isAlone: false, settleIsWaiting: true })[0]).toBe('settle');
    expect(boardSections({ isAlone: false, settleIsWaiting: false })).not.toContain('settle');
  });

  it('hides the red band while a settle request waits', () => {
    expect(showsTapeBand(true)).toBe(false);
    expect(showsTapeBand(false)).toBe(true);
  });

  it('greets you by name, or says who is at the shop', () => {
    expect(greetingLineFor({ word: 'Evening', name: 'Mara', shopperName: null })).toBe(
      'Evening, Mara.',
    );
    expect(greetingLineFor({ word: 'Morning', name: 'Mara', shopperName: 'Dev' })).toBe(
      'Dev is at the shop',
    );
  });

  it('says who started settling, and which way', () => {
    expect(settleToAnswerTitle({ askerName: 'Mara', askerOwes: false, amount: '₹1,280' })).toBe(
      'Mara asked to settle ₹1,280',
    );
    expect(settleToAnswerTitle({ askerName: 'Dev', askerOwes: true, amount: '₹1,280' })).toBe(
      'Dev says ₹1,280 is paid',
    );
  });
});
