import {
  balanceFor,
  canStartSettling,
  entriesSinceLastSettled,
  isAllSquare,
  isMonthSettled,
} from '../balance';
import type { MoneyEntry } from '../moneyEntry';
import { settlementToStart, waitingSettlementOf, type Settlement } from '../settlement';

function entry(overrides: Partial<MoneyEntry>): MoneyEntry {
  return {
    id: 'entry',
    familyId: 'ours',
    title: 'Shop, 4 things',
    amountPaise: 124000,
    paidById: 'mara',
    owedPaise: 62000,
    part: null,
    boughtAt: null,
    deliveryFeePaise: 0,
    spentAt: new Date(2026, 7, 24, 18, 0, 0),
    question: null,
    isUndone: false,
    ...overrides,
  };
}

const AUGUST = [
  entry({ id: 'shop-4', amountPaise: 124000, owedPaise: 62000 }),
  entry({ id: 'shop-19', amountPaise: 218000, owedPaise: 109000 }),
  entry({ id: 'takeaway', amountPaise: 86000, owedPaise: 43000, paidById: 'dev' }),
];

const JULY_GAS = entry({
  id: 'july-gas',
  amountPaise: 108000,
  owedPaise: 54000,
  spentAt: new Date(2026, 6, 11, 18, 0, 0),
});

function settlement(overrides: Partial<Settlement>): Settlement {
  return {
    id: 'ours_one',
    familyId: 'ours',
    month: '2026-08',
    amountPaise: 128000,
    askedById: 'mara',
    owesId: 'dev',
    status: 'asked',
    askedAt: new Date(2026, 7, 30, 9, 0, 0),
    ...overrides,
  };
}

describe('who owes what', () => {
  it('adds up both directions', () => {
    expect(balanceFor(AUGUST, [], 'mara')).toEqual({ amountPaise: 128000, direction: 'theyOwe' });
    expect(balanceFor(AUGUST, [], 'dev')).toEqual({ amountPaise: 128000, direction: 'youOwe' });
  });

  it('is even when nothing is shared', () => {
    expect(balanceFor([], [], 'mara').direction).toBe('even');
    expect(balanceFor([entry({ owedPaise: 0 })], [], 'mara').direction).toBe('even');
  });

  it('leaves out undone bills', () => {
    const ledger = [...AUGUST, entry({ id: 'undone', owedPaise: 500000, isUndone: true })];

    expect(balanceFor(ledger, [], 'mara').amountPaise).toBe(128000);
  });

  it('keeps unpaid money when the month changes', () => {
    expect(balanceFor([JULY_GAS], [], 'mara')).toEqual({
      amountPaise: 54000,
      direction: 'theyOwe',
    });
    expect(balanceFor([...AUGUST, JULY_GAS], [], 'dev')).toEqual({
      amountPaise: 182000,
      direction: 'youOwe',
    });
  });
});

describe('settling up', () => {
  it('lets either person start, but only one at a time and only when someone owes', () => {
    expect(canStartSettling(balanceFor(AUGUST, [], 'mara'), [])).toBe(true);
    expect(canStartSettling(balanceFor(AUGUST, [], 'dev'), [])).toBe(true);
    expect(canStartSettling(balanceFor(AUGUST, [], 'dev'), [settlement({})])).toBe(false);
    expect(canStartSettling(balanceFor([], [], 'mara'), [])).toBe(false);
  });

  it('saves who owes, whoever starts', () => {
    const start = { settlementId: 'ours_two', familyId: 'ours', now: new Date(2026, 7, 31) };
    const owedAsks = settlementToStart({
      ...start,
      balance: balanceFor(AUGUST, [], 'mara'),
      userId: 'mara',
      otherId: 'dev',
    });
    const owerSaysPaid = settlementToStart({
      ...start,
      balance: balanceFor(AUGUST, [], 'dev'),
      userId: 'dev',
      otherId: 'mara',
    });

    expect(owedAsks).toMatchObject({ askedById: 'mara', owesId: 'dev', amountPaise: 128000 });
    expect(owerSaysPaid).toMatchObject({ askedById: 'dev', owesId: 'dev', amountPaise: 128000 });
    expect(owedAsks.month).toBe('2026-08');
  });

  it('changes nothing until the other person says yes', () => {
    const waiting = [settlement({})];

    expect(balanceFor(AUGUST, waiting, 'mara').amountPaise).toBe(128000);
    expect(waitingSettlementOf(waiting)?.id).toBe('ours_one');
    expect(waitingSettlementOf([settlement({ status: 'agreed' })])).toBeNull();
  });

  it('owes nothing once both agree, whoever started', () => {
    const askedByOwed = [settlement({ status: 'agreed' })];
    const paidByOwer = [settlement({ status: 'agreed', askedById: 'dev', owesId: 'dev' })];

    expect(balanceFor(AUGUST, askedByOwed, 'mara').direction).toBe('even');
    expect(balanceFor(AUGUST, askedByOwed, 'dev').direction).toBe('even');
    expect(balanceFor(AUGUST, paidByOwer, 'mara').direction).toBe('even');
    expect(balanceFor(AUGUST, paidByOwer, 'dev').direction).toBe('even');
  });

  it('counts every bill since the last agreed settlement, across months', () => {
    const julySettled = settlement({
      id: 'ours_july',
      month: '2026-07',
      amountPaise: 54000,
      status: 'agreed',
      askedAt: new Date(2026, 6, 20, 9, 0, 0),
    });
    const lateJuly = entry({
      id: 'late-july',
      owedPaise: 30000,
      spentAt: new Date(2026, 6, 28, 18, 0, 0),
    });
    const ledger = [...AUGUST, lateJuly, JULY_GAS];

    expect(balanceFor(ledger, [julySettled], 'mara')).toEqual({
      amountPaise: 158000,
      direction: 'theyOwe',
    });
    expect(entriesSinceLastSettled(ledger, [julySettled]).map(bill => bill.id)).toEqual([
      'shop-4',
      'shop-19',
      'takeaway',
      'late-july',
    ]);
  });

  it('works with more than one settlement in a month', () => {
    const first = settlement({
      id: 'ours_first',
      amountPaise: 128000,
      status: 'agreed',
      askedAt: new Date(2026, 7, 25, 9, 0, 0),
    });
    const second = settlement({
      id: 'ours_second',
      amountPaise: 20000,
      askedById: 'mara',
      owesId: 'mara',
      status: 'agreed',
      askedAt: new Date(2026, 7, 28, 9, 0, 0),
    });
    const devPaid = entry({
      id: 'plumber',
      paidById: 'dev',
      owedPaise: 20000,
      spentAt: new Date(2026, 7, 27, 9, 0, 0),
    });
    const afterBoth = entry({
      id: 'milk',
      owedPaise: 4000,
      spentAt: new Date(2026, 7, 29, 9, 0, 0),
    });

    expect(balanceFor([...AUGUST, devPaid], [first], 'mara')).toEqual({
      amountPaise: 20000,
      direction: 'youOwe',
    });
    expect(balanceFor([...AUGUST, devPaid, afterBoth], [first, second], 'mara')).toEqual({
      amountPaise: 4000,
      direction: 'theyOwe',
    });
  });

  it('still reads a settlement saved before who owes was kept', () => {
    const old = settlement({ id: 'ours_2026-08', owesId: null, status: 'agreed' });

    expect(balanceFor(AUGUST, [old], 'mara').direction).toBe('even');
    expect(balanceFor(AUGUST, [old], 'dev').direction).toBe('even');
  });

  it('leaves the rest owed when the bills changed after asking', () => {
    const agreed = settlement({ amountPaise: 100000, status: 'agreed' });

    expect(balanceFor(AUGUST, [agreed], 'dev')).toEqual({
      amountPaise: 28000,
      direction: 'youOwe',
    });
  });
});

describe('what a month says', () => {
  const julyAgreed = settlement({
    id: 'ours_july',
    month: '2026-07',
    amountPaise: 54000,
    status: 'agreed',
    askedAt: new Date(2026, 6, 20, 9, 0, 0),
  });

  it('only says settled when it was', () => {
    expect(isMonthSettled([JULY_GAS], [], '2026-07')).toBe(false);
    expect(isMonthSettled([JULY_GAS], [{ ...julyAgreed, status: 'asked' }], '2026-07')).toBe(false);
    expect(isMonthSettled([JULY_GAS], [julyAgreed], '2026-07')).toBe(true);
    expect(isMonthSettled([], [julyAgreed], '2026-06')).toBe(false);
  });

  it('is not settled while a later bill of that month is still open', () => {
    const lateJuly = entry({ id: 'late', spentAt: new Date(2026, 6, 28, 18, 0, 0) });

    expect(isMonthSettled([lateJuly, JULY_GAS], [julyAgreed], '2026-07')).toBe(false);
  });

  it('is all square only straight after both said yes', () => {
    const agreed = settlement({ status: 'agreed' });
    const later = entry({ id: 'later', owedPaise: 0, spentAt: new Date(2026, 7, 31, 9, 0, 0) });
    const sharedLater = [
      entry({ id: 'a', owedPaise: 5000, spentAt: new Date(2026, 7, 31, 9, 0, 0) }),
      entry({ id: 'b', owedPaise: 5000, paidById: 'dev', spentAt: new Date(2026, 7, 31, 9, 0, 0) }),
    ];

    expect(isAllSquare(AUGUST, [agreed], 'mara')).toBe(true);
    expect(isAllSquare([...AUGUST, later], [agreed], 'mara')).toBe(true);
    expect(isAllSquare([...AUGUST, ...sharedLater], [agreed], 'mara')).toBe(false);
    expect(isAllSquare([], [], 'mara')).toBe(false);
  });
});
