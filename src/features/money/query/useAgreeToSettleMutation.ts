import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { settlementsRepository } from '../data/settlementsRepository';

interface SettlementOfMonth {
  familyId: string;
  month: string;
}

export function useAgreeToSettleMutation() {
  return useMutation({
    mutationFn: ({ familyId, month }: SettlementOfMonth) =>
      settlementsRepository.agreeToSettle(familyId, month),
    onError: () => showToast.error({ title: 'Could not save your yes. Try again.' }),
  });
}

export function useTakeBackSettleMutation() {
  return useMutation({
    mutationFn: ({ familyId, month }: SettlementOfMonth) =>
      settlementsRepository.takeBack(familyId, month),
    onError: () => showToast.error({ title: 'Could not take it back. Try again.' }),
  });
}
