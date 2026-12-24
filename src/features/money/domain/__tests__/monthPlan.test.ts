import type { MoneyEntry } from '../moneyEntry';
import {
  LOOKED_AFTER_BY_BOTH,
  partLineFor,
  planNoteFor,
  plannedPaise,
  spentOnPart,
  starterParts,
  tidyPartName,
  whoLooksAfter,
  withPart,
  withoutPart,
  type MonthPart,
} from '../monthPlan';
import { paiseFromRupeeTyping, rupeeTypingOf } from '../rupeeTyping';

const DEV = { userId: 'dev', name: 'Dev' };

function part(name: string, amountPaise: number, lookedAfterBy = LOOKED_AFTER_BY_BOTH): MonthPart {
  return { id: name.toLowerCase(), name, amountPaise, lookedAfterBy };
}

function bill(partName: string | null, amountPaise: number): MoneyEntry {
  return {
    id: `${partName}-${amountPaise}`,
    familyId: 'ours',
    title: 'Bill',
    amountPaise,
    paidById: 'mara',
    owedPaise: 0,
    part: partName,
    boughtAt: null,
    deliveryFeePaise: 0,
    spentAt: new Date(2026, 7, 4),
    question: null,
    isUndone: false,
  };
}

describe('the parts of a month', () => {
  it('starts with five parts, nothing planned and both looking after them', () => {
    const parts = starterParts();

    expect(parts.map(starter => starter.name)).toEqual([
      'Rent',
      'Groceries',
      'Help at home',
      'Bills',
      'Eating out',
    ]);
    expect(plannedPaise(parts)).toBe(0);
    expect(parts.every(starter => starter.lookedAfterBy === LOOKED_AFTER_BY_BOTH)).toBe(true);
    expect(new Set(parts.map(starter => starter.id)).size).toBe(5);
  });

  it('says nothing until there is a month and at least one planned part', () => {
    expect(planNoteFor({ budgetPaise: 0, parts: [part('Rent', 2200000)] })).toBeNull();
    expect(planNoteFor({ budgetPaise: 4000000, parts: [part('Rent', 0)] })).toBeNull();
  });

  it('says what is not planned yet, when every rupee has a place, and when it is too much', () => {
    const parts = [part('Rent', 2200000), part('Groceries', 800000)];

    expect(planNoteFor({ budgetPaise: 4000000, parts })).toEqual({
      text: '₹10,000 not planned yet.',
      isError: false,
    });
    expect(planNoteFor({ budgetPaise: 3000000, parts })).toEqual({
      text: 'Every rupee has a place.',
      isError: false,
    });
    expect(planNoteFor({ budgetPaise: 2500000, parts })).toEqual({
      text: 'The parts are ₹5,000 more than the month.',
      isError: true,
    });
  });

  it('adds up what was spent on one part only', () => {
    const entries = [
      bill('Groceries', 124000),
      bill('Groceries', 218000),
      bill('Eating out', 86000),
    ];

    expect(spentOnPart(entries, 'Groceries')).toBe(342000);
    expect(spentOnPart([bill(null, 5000)], 'Groceries')).toBe(0);
    expect(spentOnPart([{ ...bill('Groceries', 5000), isUndone: true }], 'Groceries')).toBe(0);
    expect(partLineFor(342000, 'Both of you')).toBe('₹3,420 spent. Both of you');
    expect(partLineFor(0, 'You look after it')).toBe('You look after it');
  });

  it('reads who looks after a part from each side', () => {
    expect(whoLooksAfter(part('Rent', 1, 'mara'), 'mara', DEV)).toBe('You look after it');
    expect(whoLooksAfter(part('Bills', 1, 'dev'), 'mara', DEV)).toBe('Dev looks after it');
    expect(whoLooksAfter(part('Bills', 1), 'mara', DEV)).toBe('Both of you');
    expect(whoLooksAfter(part('Bills', 1, 'someone-who-left'), 'mara', null)).toBe('Both of you');
  });

  it('changes a part in place, adds a new one at the end and removes one', () => {
    const parts = [part('Rent', 1), part('Bills', 2)];

    expect(withPart(parts, part('Rent', 5))).toEqual([part('Rent', 5), part('Bills', 2)]);
    expect(withPart(parts, part('School', 3)).map(each => each.name)).toEqual([
      'Rent',
      'Bills',
      'School',
    ]);
    expect(withoutPart(parts, 'rent')).toEqual([part('Bills', 2)]);
  });

  it('tidies a typed name', () => {
    expect(tidyPartName('  School   fees ')).toBe('School fees');
    expect(tidyPartName('x'.repeat(40))).toHaveLength(24);
  });
});

describe('typing an amount in whole rupees', () => {
  it('keeps the digits only, up to eight of them', () => {
    expect(paiseFromRupeeTyping('₹40,000')).toBe(4000000);
    expect(paiseFromRupeeTyping('')).toBe(0);
    expect(paiseFromRupeeTyping('123456789')).toBe(1234567800);
  });

  it('shows the amount with the rupee sign, and nothing for zero', () => {
    expect(rupeeTypingOf(4000000)).toBe('₹40,000');
    expect(rupeeTypingOf(0)).toBe('');
  });
});
