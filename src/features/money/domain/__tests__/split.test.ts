import { halfOf, owedPaiseFor, splitLabelFor } from '../split';

describe('splitting a bill', () => {
  it('splits in half', () => {
    expect(owedPaiseFor(149900, 'half')).toBe(74950);
  });

  it('gives the odd paisa to the person who paid', () => {
    expect(halfOf(101)).toBe(50);
    expect(owedPaiseFor(101, 'half')).toBe(50);
  });

  it('owes nothing when it is all mine', () => {
    expect(owedPaiseFor(149900, 'allMine')).toBe(0);
  });

  it('takes another amount', () => {
    expect(owedPaiseFor(149900, 'another', 50000)).toBe(50000);
  });

  it('never lets the other person owe more than the bill or less than nothing', () => {
    expect(owedPaiseFor(149900, 'another', 999900)).toBe(149900);
    expect(owedPaiseFor(149900, 'another', -100)).toBe(0);
  });

  it('names the split on a line', () => {
    expect(splitLabelFor({ amountPaise: 124000, owedPaise: 62000 })).toBe('split 50/50');
    expect(splitLabelFor({ amountPaise: 124000, owedPaise: 0 })).toBe('not shared');
    expect(splitLabelFor({ amountPaise: 124000, owedPaise: 30000 })).toBe('custom split');
  });
});
