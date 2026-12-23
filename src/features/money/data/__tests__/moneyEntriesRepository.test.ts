import { database } from '@/library/database/database';

import { activityDetailFor, activityTextFor, shopTitleFor } from '../../domain/entryWording';
import type { MoneyEntry } from '../../domain/moneyEntry';
import { halfOf } from '../../domain/split';
import { moneyEntriesRepository } from '../moneyEntriesRepository';

jest.mock('@/library/database/database', () => {
  const { createMemoryDatabase } = jest.requireActual('@/library/database/memoryDatabase');
  return { database: createMemoryDatabase() };
});

interface StoredActivity {
  familyId: string;
  kind: string;
  actorId: string;
  text: string;
  detail: string;
  createdAt: Date;
}

function readEntries(): Promise<MoneyEntry[]> {
  return new Promise((resolve, reject) => {
    const stopListening = moneyEntriesRepository.subscribeToEntries(
      'ours',
      entries => {
        resolve(entries);
        setTimeout(() => stopListening(), 0);
      },
      reject,
    );
  });
}

function readActivity(): Promise<StoredActivity[]> {
  return new Promise((resolve, reject) => {
    const stopListening = database.subscribeToQuery<StoredActivity>(
      'activity',
      [{ field: 'familyId', equals: 'ours' }],
      documents => {
        resolve(documents);
        setTimeout(() => stopListening(), 0);
      },
      reject,
    );
  });
}

describe('saving a shop total', () => {
  const title = shopTitleFor(4);
  const amountPaise = 124000;
  const owedPaise = halfOf(amountPaise);

  beforeAll(() =>
    moneyEntriesRepository.saveEntry({
      entryId: 'shop-total',
      familyId: 'ours',
      title,
      amountPaise,
      paidById: 'mara',
      owedPaise,
      part: 'Groceries',
      activityText: activityTextFor(title),
      activityDetail: activityDetailFor(amountPaise, owedPaise),
    }),
  );

  it('writes the entry in whole paise with a real time', async () => {
    const [entry] = await readEntries();

    expect(entry).toMatchObject({
      id: 'shop-total',
      title: 'Shop, 4 things',
      amountPaise: 124000,
      paidById: 'mara',
      owedPaise: 62000,
      question: null,
      isUndone: false,
    });
    expect(entry.spentAt).toBeInstanceOf(Date);
  });

  it('tells the other person in the same batch', async () => {
    const [activity] = await readActivity();

    expect(activity).toMatchObject({
      kind: 'money',
      actorId: 'mara',
      text: 'finished a shop',
      detail: '₹1,240, split 50/50. Each half is ₹620.',
    });
  });

  it('can be undone, asked about and taken back', async () => {
    await moneyEntriesRepository.setEntryUndone('shop-total', true);
    await moneyEntriesRepository.setEntryQuestion('shop-total', 'This looks high.');
    expect((await readEntries())[0]).toMatchObject({
      isUndone: true,
      question: 'This looks high.',
    });

    await moneyEntriesRepository.deleteEntry('shop-total');
    expect(await readEntries()).toEqual([]);
  });
});
