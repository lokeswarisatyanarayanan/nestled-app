import { billHasChanged, owedAfterChange, splitSentenceFor, splitWordsFor } from '../billChange';
import type { MoneyEntry } from '../moneyEntry';

const HALF = { amountPaise: 84000, owedPaise: 42000 };
const MINE = { amountPaise: 84000, owedPaise: 0 };
const CUSTOM = { amountPaise: 84000, owedPaise: 30000 };

describe('changing a bill', () => {
  it('keeps half each as half of the new amount', () => {
    expect(owedAfterChange(HALF, 100000)).toBe(50000);
  });

  it('keeps all mine as nothing owed', () => {
    expect(owedAfterChange(MINE, 100000)).toBe(0);
  });

  it('keeps a custom amount, but never more than the bill', () => {
    expect(owedAfterChange(CUSTOM, 100000)).toBe(30000);
    expect(owedAfterChange(CUSTOM, 20000)).toBe(20000);
  });

  it('words the split on your own bill', () => {
    expect(splitWordsFor(HALF)).toBe('Half each, ₹420');
    expect(splitWordsFor(HALF, 100000)).toBe('Half each, ₹500');
    expect(splitWordsFor(MINE)).toBe('All mine');
    expect(splitWordsFor(CUSTOM)).toBe('Custom');
    expect(splitSentenceFor(HALF)).toBe('Half each');
    expect(splitSentenceFor(MINE)).toBe('Not shared');
    expect(splitSentenceFor(CUSTOM)).toBe('Custom split');
  });

  it('only counts as changed when the words or the amount differ', () => {
    const bill = { title: 'Internet', amountPaise: 84000 } as MoneyEntry;

    expect(billHasChanged(bill, { title: 'Internet', amountPaise: 84000 })).toBe(false);
    expect(billHasChanged(bill, { title: 'Internet', amountPaise: 90000 })).toBe(true);
    expect(billHasChanged(bill, { title: 'Wifi', amountPaise: 84000 })).toBe(true);
  });
});
