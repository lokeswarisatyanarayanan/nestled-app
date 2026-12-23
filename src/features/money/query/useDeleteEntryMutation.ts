import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { moneyEntriesRepository } from '../data/moneyEntriesRepository';

export function useDeleteEntryMutation() {
  return useMutation({
    mutationFn: (entryId: string) => moneyEntriesRepository.deleteEntry(entryId),
    onError: () => showToast.error({ title: 'Could not take that back. Try again.' }),
  });
}
