import { balanceFor, canAskToSettle } from '../balance';
import type { MoneyEntry } from '../moneyEntry';
import type { Settlement } from '../settlement';

const NOW = new Date(2026, 7, 31, 20, 0, 0);

function entry(overrides: Partial<MoneyEntry>): MoneyEntry {
  return {
    id: 'entry',
    familyId: 'ours',
    title: 'Shop, 4 things',
    amountPaise: 124000,
    paidById: 'mara',
    owedPaise: 62000,
    part: null,
    spentAt: new Date(2026, 7, 24, 18, 0, 0),
    question: null,
    isUndone: false,
    ...overrides,
  };
}

const LEDGER = [
  entry({ id: 'shop-4', amountPaise: 124000, owedPaise: 62000 }),
  entry({ id: 'shop-19', amountPaise: 218000, owedPaise: 109000 }),
  entry({ id: 'takeaway', amountPaise: 86000, owedPaise: 43000, paidById: 'dev' }),
];

function settlement(overrides: Partial<Settlement>): Settlement {
  return {
    id: 'ours_2026-08',
    familyId: 'ours',
    month: '2026-08',
    amountPaise: 128000,
    askedById: 'mara',
    status: 'asked',
    askedAt: new Date(2026, 7, 30, 9, 0, 0),
    ...overrides,
  };
}

describe('who owes what', () => {
  it('adds up both directions', () => {
    expect(balanceFor(LEDGER, null, 'mara', NOW)).toEqual({
      amountPaise: 128000,
      direction: 'theyOwe',
    });
    expect(balanceFor(LEDGER, null, 'dev', NOW)).toEqual({
      amountPaise: 128000,
      direction: 'youOwe',
    });
  });

  it('is even when nothing is shared', () => {
    expect(balanceFor([], null, 'mara', NOW).direction).toBe('even');
    expect(balanceFor([entry({ owedPaise: 0 })], null, 'mara', NOW).direction).toBe('even');
  });

  it('leaves out undone entries and other months', () => {
    const ledger = [
      ...LEDGER,
      entry({ id: 'undone', owedPaise: 500000, isUndone: true }),
      entry({ id: 'july', owedPaise: 700000, spentAt: new Date(2026, 6, 11, 18, 0, 0) }),
    ];

    expect(balanceFor(ledger, null, 'mara', NOW).amountPaise).toBe(128000);
  });
});

describe('settling a month', () => {
  it('lets only the person who is owed ask', () => {
    expect(canAskToSettle(balanceFor(LEDGER, null, 'mara', NOW), null)).toBe(true);
    expect(canAskToSettle(balanceFor(LEDGER, null, 'dev', NOW), null)).toBe(false);
    expect(canAskToSettle(balanceFor(LEDGER, null, 'mara', NOW), settlement({}))).toBe(false);
  });

  it('fixes the amount once someone has asked', () => {
    const loggedAfterAsking = entry({
      id: 'later',
      owedPaise: 10000,
      spentAt: new Date(2026, 7, 31, 10, 0, 0),
    });
    const ledger = [...LEDGER, loggedAfterAsking];

    expect(balanceFor(ledger, settlement({}), 'mara', NOW)).toEqual({
      amountPaise: 128000,
      direction: 'theyOwe',
    });
    expect(balanceFor(ledger, settlement({}), 'dev', NOW)).toEqual({
      amountPaise: 128000,
      direction: 'youOwe',
    });
  });

  it('owes nothing once both agree', () => {
    const agreed = settlement({ status: 'agreed' });

    expect(balanceFor(LEDGER, agreed, 'mara', NOW)).toEqual({ amountPaise: 0, direction: 'even' });
  });

  it('counts only what was logged after asking once the month is agreed', () => {
    const agreed = settlement({ status: 'agreed' });
    const loggedAfterAsking = entry({
      id: 'later',
      paidById: 'dev',
      owedPaise: 10000,
      spentAt: new Date(2026, 7, 31, 10, 0, 0),
    });

    expect(balanceFor([...LEDGER, loggedAfterAsking], agreed, 'mara', NOW)).toEqual({
      amountPaise: 10000,
      direction: 'youOwe',
    });
  });

  it('goes back to the running balance when the ask is taken back', () => {
    expect(balanceFor(LEDGER, null, 'mara', NOW).amountPaise).toBe(128000);
  });

  it('ignores a settlement from another month', () => {
    const lastMonth = settlement({ month: '2026-07', status: 'agreed' });

    expect(balanceFor(LEDGER, lastMonth, 'mara', NOW).amountPaise).toBe(128000);
  });
});
