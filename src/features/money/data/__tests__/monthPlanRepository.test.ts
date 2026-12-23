import { memoryDatabase } from '@/library/database/memoryDatabase';

import { starterParts, type MonthPlan } from '../../domain/monthPlan';
import { monthPlanRepository } from '../monthPlanRepository';

const FAMILY_ID = 'month-plan-house';

function settle(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 0));
}

describe('the month plan of a house', () => {
  const plansSeen: MonthPlan[] = [];
  let stopListening = () => undefined as void;

  beforeAll(async () => {
    await memoryDatabase.setDocument('families', FAMILY_ID, {
      name: 'Ours',
      code: 'TAPE47',
      memberIds: ['mara'],
      createdById: 'mara',
    });
    stopListening = monthPlanRepository.subscribeToPlan(
      FAMILY_ID,
      plan => plansSeen.push(plan),
      () => undefined,
    );
    await settle();
  });

  afterAll(() => stopListening());

  it('starts with no month set and the five starter parts', () => {
    expect(plansSeen[plansSeen.length - 1]).toEqual({ budgetPaise: 0, parts: starterParts() });
  });

  it('saves any whole amount as the month and shows it to whoever is reading', async () => {
    await monthPlanRepository.setBudget(FAMILY_ID, 4000000);
    await settle();

    expect(plansSeen[plansSeen.length - 1].budgetPaise).toBe(4000000);
    expect(await memoryDatabase.getDocument('families', FAMILY_ID)).toMatchObject({
      monthlyBudgetPaise: 4000000,
      name: 'Ours',
    });
  });

  it('refuses half a paisa and less than nothing', async () => {
    await expect(monthPlanRepository.setBudget(FAMILY_ID, 12.5)).rejects.toThrow();
    await expect(monthPlanRepository.setBudget(FAMILY_ID, -100)).rejects.toThrow();
  });

  it('saves the parts without touching the month or the house', async () => {
    const parts = [{ id: 'rent', name: 'Rent', amountPaise: 2200000, lookedAfterBy: 'mara' }];
    await monthPlanRepository.setParts(FAMILY_ID, parts);
    await settle();

    expect(plansSeen[plansSeen.length - 1]).toEqual({ budgetPaise: 4000000, parts });
    expect(await memoryDatabase.getDocument('families', FAMILY_ID)).toMatchObject({
      memberIds: ['mara'],
      code: 'TAPE47',
    });
  });
});
