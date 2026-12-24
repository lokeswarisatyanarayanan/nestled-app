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
    part: null,
    boughtAt: null,
    deliveryFeePaise: 0,
    spentAt: new Date(2026, 5, day, 18, 0, 0),
    question: null,
    isUndone,
  };
}

const JUNE = new Date(2026, 5, 1);
const BUDGET = 800000;

describe('the spent bar of a month', () => {
  it('is empty when nothing was logged', () => {
    expect(monthSpendFor([], JUNE, BUDGET)).toEqual({
      totalPaise: 0,
      budgetPaise: BUDGET,
      fraction: 0,
      isOverBudget: false,
    });
  });

  it('adds up the month and fills the bar by that share of the budget', () => {
    const spend = monthSpendFor(
      [spent(4, 120000), spent(4, 30000), spent(10, 250000)],
      JUNE,
      BUDGET,
    );

    expect(spend.totalPaise).toBe(400000);
    expect(spend.fraction).toBe(0.5);
    expect(spend.isOverBudget).toBe(false);
  });

  it('has no bar and is never over when the house has not set a month', () => {
    const spend = monthSpendFor([spent(4, 120000)], JUNE, 0);

    expect(spend.totalPaise).toBe(120000);
    expect(spend.fraction).toBe(0);
    expect(spend.isOverBudget).toBe(false);
  });

  it('is full but not over when the budget is spent exactly', () => {
    const spend = monthSpendFor([spent(4, BUDGET)], JUNE, BUDGET);

    expect(spend.fraction).toBe(1);
    expect(spend.isOverBudget).toBe(false);
  });

  it('stays full and says over when more than the budget is spent', () => {
    const spend = monthSpendFor([spent(4, 900000)], JUNE, BUDGET);

    expect(spend.fraction).toBe(1);
    expect(spend.isOverBudget).toBe(true);
  });

  it('leaves out undone entries and other months', () => {
    const july = { ...spent(2, 70000), id: 'july', spentAt: new Date(2026, 6, 2) };
    const spend = monthSpendFor([spent(4, 100000), spent(5, 500000, true), july], JUNE, BUDGET);

    expect(spend.totalPaise).toBe(100000);
  });

  it('shows this month and the three before it', () => {
    const months = monthsShown(new Date(2026, 1, 14));

    expect(months.map(month => month.getMonth())).toEqual([10, 11, 0, 1]);
    expect(months[0].getFullYear()).toBe(2025);
  });
});
