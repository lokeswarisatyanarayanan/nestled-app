import { moneyRowLineFor, pastMonthTextFor, spentTextFor } from '../moneyRows';

const BILL = {
  amountPaise: 124000,
  owedPaise: 62000,
  spentAt: new Date(2026, 7, 31),
  question: null,
};

describe('the small line under a bill', () => {
  it('is only the day when it is split in half', () => {
    expect(moneyRowLineFor(BILL)).toEqual({ subtitle: '31 August', subtitleTone: 'muted' });
  });

  it('says when it is not shared or split another way', () => {
    expect(moneyRowLineFor({ ...BILL, owedPaise: 0 }).subtitle).toBe('31 August, not shared');
    expect(moneyRowLineFor({ ...BILL, owedPaise: 40000 }).subtitle).toBe('31 August, custom split');
  });

  it('shows a question in the needs you colour', () => {
    expect(moneyRowLineFor({ ...BILL, question: 'This looks high.' })).toEqual({
      subtitle: 'Asked: This looks high.',
      subtitleTone: 'needsYou',
    });
  });
});

describe('the words around the spent bar', () => {
  it('says how much of the budget is spent', () => {
    expect(spentTextFor('₹4,280', '₹8,000')).toBe('₹4,280 of ₹8,000 spent');
    expect(spentTextFor('₹4,280', null)).toBe('₹4,280 spent');
  });

  it('says a past month is settled, or that nothing was logged', () => {
    expect(pastMonthTextFor('July', 50000)).toBe('July is settled.');
    expect(pastMonthTextFor('July', 0)).toBe('Nothing was logged in July.');
  });
});
