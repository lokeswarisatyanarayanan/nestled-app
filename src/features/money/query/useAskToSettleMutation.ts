import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { settlementsRepository } from '../data/settlementsRepository';
import type { NewSettlement } from '../domain/settlement';

export function useAskToSettleMutation() {
  return useMutation({
    mutationFn: (settlement: NewSettlement) => settlementsRepository.askToSettle(settlement),
    onError: () => showToast.error({ title: 'Could not ask. Try again.' }),
  });
}
