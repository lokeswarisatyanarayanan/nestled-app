import { useMutation, useQueryClient } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';
import { reportError } from '@/library/error/reportError';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { moneyKeys } from './keys';
import { monthPlanRepository } from '../data/monthPlanRepository';
import { EMPTY_MONTH_PLAN, type MonthPart, type MonthPlan } from '../domain/monthPlan';

const COULD_NOT_SAVE = 'Could not save your month. Try again.';

export function useMonthPlanMutations() {
  const { familyId } = useCurrentSession();
  const queryClient = useQueryClient();
  const planKey = moneyKeys.plan(familyId);

  const showNow = (change: Partial<MonthPlan>) =>
    queryClient.setQueryData<MonthPlan>(planKey, plan => ({
      ...(plan ?? EMPTY_MONTH_PLAN),
      ...change,
    }));

  const onError = (error: Error) => {
    reportError('save the month', error);
    showToast.error({ title: COULD_NOT_SAVE, footerButtons: 1 });
  };

  const setBudget = useMutation({
    mutationFn: (budgetPaise: number) => monthPlanRepository.setBudget(familyId, budgetPaise),
    onMutate: budgetPaise => showNow({ budgetPaise }),
    onError,
  });

  const setParts = useMutation({
    mutationFn: (parts: MonthPart[]) => monthPlanRepository.setParts(familyId, parts),
    onMutate: parts => showNow({ parts }),
    onError,
  });

  return { setBudget: setBudget.mutate, setParts: setParts.mutate };
}
