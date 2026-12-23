import { database } from '@/library/database/database';
import type { StopListening } from '@/library/database/databaseTypes';

import { FAMILIES_COLLECTION } from './moneyCollections';

interface StoredFamilyBudget {
  monthlyBudgetPaise?: number;
}

export const DEFAULT_MONTHLY_BUDGET_PAISE = 800000;

export const budgetRepository = {
  subscribeToBudget(
    familyId: string,
    onData: (monthlyBudgetPaise: number) => void,
    onError: (error: Error) => void,
  ): StopListening {
    return database.subscribeToDocument<StoredFamilyBudget>(
      FAMILIES_COLLECTION,
      familyId,
      document => onData(document?.monthlyBudgetPaise ?? DEFAULT_MONTHLY_BUDGET_PAISE),
      onError,
    );
  },

  setBudget(familyId: string, monthlyBudgetPaise: number): Promise<void> {
    return database.updateDocument(FAMILIES_COLLECTION, familyId, { monthlyBudgetPaise });
  },
};
