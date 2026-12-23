import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { houseRepository } from '../data/houseRepository';

interface BudgetRequest {
  familyId: string;
  monthlyBudgetPaise: number;
}

export function useSetMonthlyBudgetMutation() {
  return useMutation({
    mutationFn: ({ familyId, monthlyBudgetPaise }: BudgetRequest) =>
      houseRepository.setMonthlyBudget(familyId, monthlyBudgetPaise),
    onError: () => showToast.error({ title: 'Could not save the budget', footerButtons: 2 }),
  });
}
