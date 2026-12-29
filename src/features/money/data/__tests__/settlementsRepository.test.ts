import { memoryDatabase } from '@/library/database/memoryDatabase';

import type { Settlement } from '../../domain/settlement';
import { settlementsRepository } from '../settlementsRepository';

function start(settlementId: string, overrides = {}) {
  return settlementsRepository.start({
    settlementId,
    familyId: 'ours',
    month: '2026-08',
    amountPaise: 128000,
    askedById: 'mara',
    owesId: 'dev',
    ...overrides,
  });
}

function arrive(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 5));
}

describe('settlements on the database', () => {
  let latest: Settlement[] = [];
  let stop = () => {};

  beforeEach(() => {
    memoryDatabase.clear();
    latest = [];
    stop = settlementsRepository.subscribeToSettlements(
      'ours',
      settlements => {
        latest = settlements;
      },
      () => {},
    );
  });

  afterEach(() => stop());

  it('keeps who owes, and lets the other person agree', async () => {
    await start('ours_one');
    await arrive();

    expect(latest).toHaveLength(1);
    expect(latest[0]).toMatchObject({
      id: 'ours_one',
      askedById: 'mara',
      owesId: 'dev',
      status: 'asked',
      amountPaise: 128000,
    });

    await settlementsRepository.agree('ours_one');
    await arrive();
    expect(latest[0].status).toBe('agreed');
  });

  it('holds more than one in the same month, newest first', async () => {
    await start('ours_one');
    await settlementsRepository.agree('ours_one');
    await arrive();
    await start('ours_two', { askedById: 'dev', owesId: 'dev', amountPaise: 20000 });
    await arrive();

    expect(latest.map(settlement => settlement.id)).toEqual(['ours_two', 'ours_one']);
    expect(latest.map(settlement => settlement.status)).toEqual(['asked', 'agreed']);
  });

  it('takes one back without touching the others', async () => {
    await start('ours_one');
    await settlementsRepository.agree('ours_one');
    await start('ours_two');
    await settlementsRepository.takeBack('ours_two');
    await arrive();

    expect(latest.map(settlement => settlement.id)).toEqual(['ours_one']);
  });

  it('reads one saved before who owes was kept', async () => {
    memoryDatabase.seed('settlements', [
      {
        id: 'ours_2026-07',
        familyId: 'ours',
        month: '2026-07',
        amountPaise: 54000,
        askedById: 'mara',
        status: 'agreed',
        createdAt: new Date(2026, 6, 20),
      },
    ]);
    await arrive();

    expect(latest).toHaveLength(1);
    expect(latest[0]).toMatchObject({ id: 'ours_2026-07', owesId: null, status: 'agreed' });
  });

  it('only shows this house', async () => {
    await start('theirs_one', { familyId: 'theirs' });
    await arrive();

    expect(latest).toEqual([]);
  });
});
