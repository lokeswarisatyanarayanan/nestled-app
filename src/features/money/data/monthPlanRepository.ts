import { database } from '@/library/database/database';
import type { StopListening } from '@/library/database/databaseTypes';

import { FAMILIES_COLLECTION } from './moneyCollections';
import { starterParts, type MonthPart, type MonthPlan } from '../domain/monthPlan';

interface StoredFamilyPlan {
  monthlyBudgetPaise?: number;
  monthParts?: MonthPart[];
}

function toMonthPlan(document: StoredFamilyPlan | null): MonthPlan {
  return {
    budgetPaise: document?.monthlyBudgetPaise ?? 0,
    parts: document?.monthParts ?? starterParts(),
  };
}

export const monthPlanRepository = {
  subscribeToPlan(
    familyId: string,
    onData: (plan: MonthPlan) => void,
    onError: (error: Error) => void,
  ): StopListening {
    return database.subscribeToDocument<StoredFamilyPlan>(
      FAMILIES_COLLECTION,
      familyId,
      document => onData(toMonthPlan(document)),
      onError,
    );
  },

  setBudget(familyId: string, budgetPaise: number): Promise<void> {
    if (!Number.isInteger(budgetPaise) || budgetPaise < 0) {
      return Promise.reject(
        new Error('A month is a whole amount of paise, never less than nothing'),
      );
    }
    return database.updateDocument(FAMILIES_COLLECTION, familyId, {
      monthlyBudgetPaise: budgetPaise,
    });
  },

  setParts(familyId: string, parts: MonthPart[]): Promise<void> {
    return database.updateDocument(FAMILIES_COLLECTION, familyId, { monthParts: parts });
  },
};
