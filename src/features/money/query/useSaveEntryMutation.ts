import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { moneyEntriesRepository } from '../data/moneyEntriesRepository';
import type { NewMoneyEntry } from '../domain/moneyEntry';

export function useSaveEntryMutation() {
  return useMutation({
    mutationFn: (entry: NewMoneyEntry) => moneyEntriesRepository.saveEntry(entry),
    onError: () => showToast.error({ title: 'Could not save that. Try again.' }),
  });
}
