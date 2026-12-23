import { addActivityToBatch } from '@/library/activity/activityWrites';
import { database } from '@/library/database/database';
import type { StopListening, StoredDocument } from '@/library/database/databaseTypes';

import { MONEY_ENTRIES_COLLECTION } from './moneyCollections';
import type { MoneyEntry, NewMoneyEntry } from '../domain/moneyEntry';

interface StoredMoneyEntry {
  familyId: string;
  title: string;
  amountPaise: number;
  paidById: string;
  owedPaise: number;
  spentAt: Date;
  question?: string | null;
  isUndone?: boolean;
}

function toMoneyEntry(document: StoredDocument<StoredMoneyEntry>): MoneyEntry {
  return {
    id: document.id,
    familyId: document.familyId,
    title: document.title,
    amountPaise: document.amountPaise,
    paidById: document.paidById,
    owedPaise: document.owedPaise,
    spentAt: document.spentAt instanceof Date ? document.spentAt : new Date(),
    question: document.question ?? null,
    isUndone: document.isUndone ?? false,
  };
}

function newestFirst(first: MoneyEntry, second: MoneyEntry): number {
  return second.spentAt.getTime() - first.spentAt.getTime();
}

export const moneyEntriesRepository = {
  subscribeToEntries(
    familyId: string,
    onData: (entries: MoneyEntry[]) => void,
    onError: (error: Error) => void,
  ): StopListening {
    return database.subscribeToQuery<StoredMoneyEntry>(
      MONEY_ENTRIES_COLLECTION,
      [{ field: 'familyId', equals: familyId }],
      documents => onData(documents.map(toMoneyEntry).sort(newestFirst)),
      onError,
    );
  },

  saveEntry(entry: NewMoneyEntry): Promise<void> {
    return database.runBatch(batch => {
      batch.set(MONEY_ENTRIES_COLLECTION, entry.entryId, {
        familyId: entry.familyId,
        title: entry.title,
        amountPaise: entry.amountPaise,
        paidById: entry.paidById,
        owedPaise: entry.owedPaise,
        spentAt: database.serverTime,
        question: null,
        isUndone: false,
        createdAt: database.serverTime,
      });
      addActivityToBatch(batch, {
        familyId: entry.familyId,
        kind: 'money',
        actorId: entry.paidById,
        text: entry.activityText,
        detail: entry.activityDetail,
      });
    });
  },

  deleteEntry(entryId: string): Promise<void> {
    return database.deleteDocument(MONEY_ENTRIES_COLLECTION, entryId);
  },

  setEntryUndone(entryId: string, isUndone: boolean): Promise<void> {
    return database.updateDocument(MONEY_ENTRIES_COLLECTION, entryId, { isUndone });
  },

  setEntryQuestion(entryId: string, question: string | null): Promise<void> {
    return database.updateDocument(MONEY_ENTRIES_COLLECTION, entryId, { question });
  },

  logShopWithoutTotal(familyId: string, actorId: string): Promise<void> {
    return database.runBatch(batch =>
      addActivityToBatch(batch, {
        familyId,
        kind: 'money',
        actorId,
        text: 'finished a shop',
        detail: 'No total logged.',
      }),
    );
  },
};
