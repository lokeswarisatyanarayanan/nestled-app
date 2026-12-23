import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { moneyEntriesRepository } from '../data/moneyEntriesRepository';

interface LogShopWithoutTotalInput {
  familyId: string;
  actorId: string;
}

export function useLogShopWithoutTotalMutation() {
  return useMutation({
    mutationFn: ({ familyId, actorId }: LogShopWithoutTotalInput) =>
      moneyEntriesRepository.logShopWithoutTotal(familyId, actorId),
    onError: () => showToast.error({ title: 'Could not log the trip. Try again.' }),
  });
}
