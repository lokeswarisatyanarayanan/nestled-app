import { database } from '@/library/database/database';
import type { StopListening, StoredDocument } from '@/library/database/databaseTypes';

import { SETTLEMENTS_COLLECTION } from './moneyCollections';
import {
  settlementIdFor,
  type NewSettlement,
  type Settlement,
  type SettlementStatus,
} from '../domain/settlement';

interface StoredSettlement {
  familyId: string;
  month: string;
  amountPaise: number;
  askedById: string;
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
    status: document.status,
    askedAt: document.createdAt instanceof Date ? document.createdAt : new Date(),
  };
}

export const settlementsRepository = {
  subscribeToSettlement(
    familyId: string,
    month: string,
    onData: (settlement: Settlement | null) => void,
    onError: (error: Error) => void,
  ): StopListening {
    return database.subscribeToDocument<StoredSettlement>(
      SETTLEMENTS_COLLECTION,
      settlementIdFor(familyId, month),
      document => onData(document ? toSettlement(document) : null),
      onError,
    );
  },

  askToSettle(settlement: NewSettlement): Promise<void> {
    return database.setDocument(
      SETTLEMENTS_COLLECTION,
      settlementIdFor(settlement.familyId, settlement.month),
      { ...settlement, status: 'asked', createdAt: database.serverTime },
    );
  },

  agreeToSettle(familyId: string, month: string): Promise<void> {
    return database.updateDocument(SETTLEMENTS_COLLECTION, settlementIdFor(familyId, month), {
      status: 'agreed',
    });
  },

  takeBack(familyId: string, month: string): Promise<void> {
    return database.deleteDocument(SETTLEMENTS_COLLECTION, settlementIdFor(familyId, month));
  },
};
