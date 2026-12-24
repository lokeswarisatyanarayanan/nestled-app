import { database } from '@/library/database/database';
import type { StopListening, StoredDocument } from '@/library/database/databaseTypes';

import { SETTLEMENTS_COLLECTION } from './moneyCollections';
import {
  newestSettlementFirst,
  type NewSettlement,
  type Settlement,
  type SettlementStatus,
} from '../domain/settlement';

interface StoredSettlement {
  familyId: string;
  month: string;
  amountPaise: number;
  askedById: string;
  owesId?: string | null;
  status: SettlementStatus;
  createdAt: Date;
}

function toSettlement(document: StoredDocument<StoredSettlement>): Settlement {
  return {
    id: document.id,
    familyId: document.familyId,
    month: document.month,
    amountPaise: document.amountPaise,
    askedById: document.askedById,
    owesId: document.owesId ?? null,
    status: document.status,
    askedAt: document.createdAt instanceof Date ? document.createdAt : new Date(),
  };
}

export const settlementsRepository = {
  subscribeToSettlements(
    familyId: string,
    onData: (settlements: Settlement[]) => void,
    onError: (error: Error) => void,
  ): StopListening {
    return database.subscribeToQuery<StoredSettlement>(
      SETTLEMENTS_COLLECTION,
      [{ field: 'familyId', equals: familyId }],
      documents => onData(documents.map(toSettlement).sort(newestSettlementFirst)),
      onError,
    );
  },

  start({ settlementId, ...settlement }: NewSettlement): Promise<void> {
    return database.setDocument(SETTLEMENTS_COLLECTION, settlementId, {
      ...settlement,
      status: 'asked',
      createdAt: database.serverTime,
    });
  },

  agree(settlementId: string): Promise<void> {
    return database.updateDocument(SETTLEMENTS_COLLECTION, settlementId, { status: 'agreed' });
  },

  takeBack(settlementId: string): Promise<void> {
    return database.deleteDocument(SETTLEMENTS_COLLECTION, settlementId);
  },
};
