import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { settlementsRepository } from '../data/settlementsRepository';

export function useAgreeToSettleMutation() {
  return useMutation({
    mutationFn: (settlementId: string) => settlementsRepository.agree(settlementId),
    onError: () => showToast.error({ title: 'Could not save your yes. Try again.' }),
  });
}

export function useTakeBackSettleMutation() {
  return useMutation({
    mutationFn: (settlementId: string) => settlementsRepository.takeBack(settlementId),
    onError: () => showToast.error({ title: 'Could not take it back. Try again.' }),
  });
}
