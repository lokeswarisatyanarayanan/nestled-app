import {
  billMistakeOf,
  billsToRepeat,
  EMPTY_BILL_DRAFT,
  halfEachLine,
  hasTypedABill,
  owedPaiseOfDraft,
  settledSplitChoice,
  splitValueFor,
  typedFromPaise,
} from '../billDraft';
import type { MoneyEntry } from '../moneyEntry';

function entry(title: string, amountPaise: number, spentAt: Date, isUndone = false): MoneyEntry {
  return {
    id: `${title}-${spentAt.getTime()}`,
    familyId: 'house',
    title,
    amountPaise,
    paidById: 'mara',
    owedPaise: 0,
    part: null,
    boughtAt: null,
    deliveryFeePaise: 0,
    spentAt,
    question: null,
    isUndone,
  };
}

describe('typing a bill', () => {
  it('starts with half each already chosen', () => {
    expect(EMPTY_BILL_DRAFT.choice).toBe('half');
    expect(splitValueFor(EMPTY_BILL_DRAFT, 'Dev')).toBe('Half each');
    expect(splitValueFor({ ...EMPTY_BILL_DRAFT, typed: '840' }, 'Dev')).toBe('Half each, ₹420');
  });

  it('words the other splits', () => {
    expect(splitValueFor({ ...EMPTY_BILL_DRAFT, typed: '840', choice: 'allMine' }, 'Dev')).toBe(
      'All mine',
    );
    expect(
      splitValueFor(
        { ...EMPTY_BILL_DRAFT, typed: '840', choice: 'another', anotherAmount: '300' },
        'Dev',
      ),
    ).toBe('Dev owes ₹300');
  });

  it('asks for the amount first, then what it is for', () => {
    expect(billMistakeOf({ title: '', typed: '' })).toBe('amount');
    expect(billMistakeOf({ title: ' ', typed: '840' })).toBe('title');
    expect(billMistakeOf({ title: 'Internet', typed: '840' })).toBeNull();
  });

  it('knows when something was typed', () => {
    expect(hasTypedABill(EMPTY_BILL_DRAFT)).toBe(false);
    expect(hasTypedABill({ title: '', typed: '8' })).toBe(true);
  });

  it('works out what the other person owes for each split', () => {
    const draft = { ...EMPTY_BILL_DRAFT, typed: '840' };

    expect(owedPaiseOfDraft(draft, true)).toBe(42000);
    expect(owedPaiseOfDraft({ ...draft, choice: 'allMine' }, true)).toBe(0);
    expect(owedPaiseOfDraft({ ...draft, choice: 'another', anotherAmount: '2000' }, true)).toBe(
      84000,
    );
    expect(owedPaiseOfDraft(draft, false)).toBe(0);
  });

  it('describes half each, and falls back to it when no other amount was typed', () => {
    expect(halfEachLine('', 'Dev')).toBe('The usual');
    expect(halfEachLine('840', 'Dev')).toBe('You ₹420, Dev ₹420');
    expect(settledSplitChoice({ ...EMPTY_BILL_DRAFT, choice: 'another' })).toBe('half');
    expect(settledSplitChoice({ ...EMPTY_BILL_DRAFT, choice: 'another', anotherAmount: '5' })).toBe(
      'another',
    );
  });

  it('turns an amount back into what was typed', () => {
    expect(typedFromPaise(84000)).toBe('840');
    expect(typedFromPaise(84050)).toBe('840.50');
  });
});

describe('same as last month', () => {
  const now = new Date(2026, 7, 10);

  it('offers last month’s bills once each, without shops or undone ones', () => {
    const entries = [
      entry('Internet', 84000, new Date(2026, 6, 20)),
      entry('internet', 80000, new Date(2026, 6, 2)),
      entry('Gas', 108000, new Date(2026, 6, 5)),
      entry('Shop, 4 things', 50000, new Date(2026, 6, 6)),
      entry('Plumber', 90000, new Date(2026, 6, 7), true),
      entry('Rent', 2000000, new Date(2026, 7, 1)),
      entry('Old bill', 1000, new Date(2026, 5, 1)),
    ];

    expect(billsToRepeat(entries, now)).toEqual([
      { title: 'Internet', amountPaise: 84000 },
      { title: 'Gas', amountPaise: 108000 },
    ]);
  });

  it('offers nothing when last month was empty', () => {
    expect(billsToRepeat([entry('Rent', 2000000, new Date(2026, 7, 1))], now)).toEqual([]);
  });
});
