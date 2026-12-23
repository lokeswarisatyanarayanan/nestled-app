import { countRunningOut, type KitchenItem } from '../KitchenItem';
import { listChangeForLevel, pressedFromLevel } from '../kitchenLevelChange';
import {
  countToGet,
  listAsMessage,
  quantityOrDefault,
  quantityText,
  textOrNothing,
  type ListItem,
} from '../ListItem';

const listItem = (overrides: Partial<ListItem>): ListItem => ({
  id: 'ours_milk',
  name: 'Milk',
  category: null,
  quantity: 1,
  unit: null,
  memo: null,
  reason: null,
  addedById: 'mara',
  gettingById: null,
  isPicked: false,
  createdAt: null,
  updatedAt: null,
  ...overrides,
});

const kitchenItem = (level: KitchenItem['level']): KitchenItem => ({
  id: level,
  name: level,
  category: null,
  level,
  lastBoughtAt: null,
  updatedById: null,
  updatedAt: null,
});

describe('quantity, unit and memo', () => {
  it('defaults the quantity to one', () => {
    expect(quantityOrDefault(undefined)).toBe(1);
    expect(quantityOrDefault(null)).toBe(1);
    expect(quantityOrDefault(0)).toBe(1);
    expect(quantityOrDefault(3)).toBe(3);
  });

  it('treats an empty unit or memo as none', () => {
    expect(textOrNothing(undefined)).toBeNull();
    expect(textOrNothing('  ')).toBeNull();
    expect(textOrNothing(' packets ')).toBe('packets');
  });

  it('shows a quantity only when it is more than one or has a unit', () => {
    expect(quantityText(listItem({}))).toBe('');
    expect(quantityText(listItem({ quantity: 3 }))).toBe('3');
    expect(quantityText(listItem({ quantity: 2, unit: 'packets' }))).toBe('2 packets');
    expect(quantityText(listItem({ quantity: 1, unit: 'kg' }))).toBe('1 kg');
  });

  it('sends what is still to get, with amounts and memos', () => {
    const message = listAsMessage([
      listItem({ quantity: 2, unit: 'packets' }),
      listItem({ name: 'Candles', memo: 'The number ones' }),
      listItem({ name: 'Bread', isPicked: true }),
    ]);

    expect(message).toBe('To get:\n- Milk (2 packets)\n- Candles (The number ones)');
  });
});

describe('counts for Home', () => {
  it('counts what is not in the trolley yet', () => {
    expect(countToGet([listItem({}), listItem({ isPicked: true }), listItem({})])).toBe(2);
  });

  it('counts kitchen things that are low or out', () => {
    expect(countRunningOut([kitchenItem('plenty'), kitchenItem('low'), kitchenItem('out')])).toBe(
      2,
    );
  });
});

describe('listChangeForLevel', () => {
  it('adds, changes the reason, or leaves the list alone when pressed', () => {
    expect(listChangeForLevel('low', null)).toEqual({ kind: 'add', reason: 'low' });
    expect(listChangeForLevel('out', { reason: 'low' })).toEqual({
      kind: 'setReason',
      reason: 'out',
    });
    expect(listChangeForLevel('out', { reason: null })).toEqual({
      kind: 'setReason',
      reason: 'out',
    });
    expect(listChangeForLevel('low', { reason: 'low' })).toEqual({ kind: 'leave' });
  });

  it('removes on clearing only what the kitchen put there', () => {
    expect(listChangeForLevel(null, { reason: 'out' })).toEqual({ kind: 'remove' });
    expect(listChangeForLevel(null, { reason: null })).toEqual({ kind: 'leave' });
    expect(listChangeForLevel(null, null)).toEqual({ kind: 'leave' });
  });

  it('reads plenty as nothing pressed', () => {
    expect(pressedFromLevel('plenty')).toBeNull();
    expect(pressedFromLevel('out')).toBe('out');
    expect(pressedFromLevel(undefined)).toBeNull();
  });
});
