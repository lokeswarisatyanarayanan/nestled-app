import type { MoneyEntry } from '../moneyEntry';
import { monthSpendFor, monthsShown } from '../monthSpend';

function spent(day: number, amountPaise: number, isUndone = false): MoneyEntry {
  return {
    id: `entry-${day}-${amountPaise}`,
    familyId: 'ours',
    title: 'Shop',
    amountPaise,
    paidById: 'mara',
    owedPaise: amountPaise / 2,
    spentAt: new Date(2026, 5, day, 18, 0, 0),
    question: null,
    isUndone,
  };
}

const JUNE = new Date(2026, 5, 1);
const BUDGET = 800000;

describe('spending in a month', () => {
  it('has one bar for each day of the month', () => {
    expect(monthSpendFor([], JUNE, BUDGET).bars).toHaveLength(30);
  });

  it('leaves days without spending empty', () => {
    const spend = monthSpendFor([spent(4, 120000)], JUNE, BUDGET);

    expect(spend.bars[0].heightFraction).toBeNull();
    expect(spend.bars[3].heightFraction).toBe(1);
  });

  it('sizes bars against the biggest day and keeps small days visible', () => {
    const spend = monthSpendFor(
      [spent(4, 100000), spent(10, 50000), spent(18, 1000)],
      JUNE,
      BUDGET,
    );

    expect(spend.bars[9].heightFraction).toBe(0.5);
    expect(spend.bars[17].heightFraction).toBe(0.14);
  });

  it('adds up the month and says what is left', () => {
    const spend = monthSpendFor(
      [spent(4, 120000), spent(4, 30000), spent(10, 91000)],
      JUNE,
      BUDGET,
    );

    expect(spend.totalPaise).toBe(241000);
    expect(spend.differencePaise).toBe(559000);
    expect(spend.isOverBudget).toBe(false);
  });

  it('marks a day once the running total is ahead of the budget for that day', () => {
    const spend = monthSpendFor([spent(2, 100000), spent(20, 10000)], JUNE, BUDGET);

    expect(spend.bars[1].isOverPace).toBe(true);
    expect(spend.bars[19].isOverPace).toBe(false);
  });

  it('says when the month is over budget and leaves out undone entries', () => {
    const spend = monthSpendFor([spent(4, 900000), spent(5, 500000, true)], JUNE, BUDGET);

    expect(spend.isOverBudget).toBe(true);
    expect(spend.differencePaise).toBe(100000);
  });

  it('shows this month and the three before it', () => {
    const months = monthsShown(new Date(2026, 1, 14));

    expect(months.map(month => month.getMonth())).toEqual([10, 11, 0, 1]);
    expect(months[0].getFullYear()).toBe(2025);
  });
});
