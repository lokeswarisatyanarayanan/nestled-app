import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { budgetRepository } from '../data/budgetRepository';

interface SetBudgetInput {
  familyId: string;
  monthlyBudgetPaise: number;
}

export function useSetBudgetMutation() {
  return useMutation({
    mutationFn: ({ familyId, monthlyBudgetPaise }: SetBudgetInput) =>
      budgetRepository.setBudget(familyId, monthlyBudgetPaise),
    onError: () => showToast.error({ title: 'Could not change the budget. Try again.' }),
  });
}
