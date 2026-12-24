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

  it('can be undone, asked about and put back', async () => {
    await moneyEntriesRepository.setEntryUndone('shop-total', true);
    await moneyEntriesRepository.setEntryQuestion('shop-total', 'This looks high.');
    expect((await readEntries())[0]).toMatchObject({
      isUndone: true,
      question: 'This looks high.',
    });

    await moneyEntriesRepository.setEntryUndone('shop-total', false);
    expect((await readEntries())[0]).toMatchObject({ isUndone: false });
  });
});

describe('changing a bill', () => {
  const spentAt = new Date(2026, 6, 4);

  beforeAll(async () => {
    await database.setDocument('moneyEntries', 'internet', {
      familyId: 'ours',
      title: 'Internet',
      amountPaise: 84000,
      paidById: 'mara',
      owedPaise: 42000,
      part: 'Bills',
      boughtAt: null,
      deliveryFeePaise: 0,
      spentAt,
      question: 'Is this right?',
      isUndone: false,
    });
    await moneyEntriesRepository.replaceEntry(
      'internet',
      {
        entryId: 'internet-changed',
        familyId: 'ours',
        title: 'Internet',
        amountPaise: 90000,
        paidById: 'mara',
        owedPaise: 45000,
        part: 'Bills',
        activityText: 'changed internet',
        activityDetail: '₹900, split 50/50. Each half is ₹450.',
      },
      spentAt,
    );
  });

  it('marks the old bill undone and makes the new one together, on the same day', async () => {
    const entries = await readEntries();
    const before = entries.find(entry => entry.id === 'internet');
    const after = entries.find(entry => entry.id === 'internet-changed');

    expect(before).toMatchObject({ isUndone: true, amountPaise: 84000 });
    expect(after).toMatchObject({
      isUndone: false,
      amountPaise: 90000,
      owedPaise: 45000,
      question: null,
      part: 'Bills',
    });
    expect(after?.spentAt.getTime()).toBe(spentAt.getTime());
  });

  it('puts the old bill back on undo', async () => {
    await moneyEntriesRepository.putEntryBack('internet', 'internet-changed');
    const entries = await readEntries();

    expect(entries.find(entry => entry.id === 'internet')?.isUndone).toBe(false);
    expect(entries.find(entry => entry.id === 'internet-changed')?.isUndone).toBe(true);
  });
});
