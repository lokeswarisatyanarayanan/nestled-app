import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { moneyEntriesRepository } from '../data/moneyEntriesRepository';

interface ToggleEntryUndoneInput {
  entryId: string;
  isUndone: boolean;
}

export function useToggleEntryUndoneMutation() {
  return useMutation({
    mutationFn: ({ entryId, isUndone }: ToggleEntryUndoneInput) =>
      moneyEntriesRepository.setEntryUndone(entryId, isUndone),
    onError: () => showToast.error({ title: 'Could not change that. Try again.' }),
  });
}
