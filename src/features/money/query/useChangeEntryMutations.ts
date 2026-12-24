import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { moneyEntriesRepository } from '../data/moneyEntriesRepository';
import type { NewMoneyEntry } from '../domain/moneyEntry';

const COULD_NOT_SAVE = 'Could not save that. Try again.';

interface ReplaceEntryInput {
  oldEntryId: string;
  entry: NewMoneyEntry;
  spentAt: Date;
}

export function useReplaceEntryMutation() {
  return useMutation({
    mutationFn: ({ oldEntryId, entry, spentAt }: ReplaceEntryInput) =>
      moneyEntriesRepository.replaceEntry(oldEntryId, entry, spentAt),
    onError: () => showToast.error({ title: COULD_NOT_SAVE }),
  });
}

interface PutEntryBackInput {
  oldEntryId: string;
  newEntryId: string;
}

export function usePutEntryBackMutation() {
  return useMutation({
    mutationFn: ({ oldEntryId, newEntryId }: PutEntryBackInput) =>
      moneyEntriesRepository.putEntryBack(oldEntryId, newEntryId),
    onError: () => showToast.error({ title: 'Could not take that back. Try again.' }),
  });
}

export function useSetEntryUndoneMutation() {
  return useMutation({
    mutationFn: ({ entryId, isUndone }: { entryId: string; isUndone: boolean }) =>
      moneyEntriesRepository.setEntryUndone(entryId, isUndone),
    onError: () => showToast.error({ title: COULD_NOT_SAVE }),
  });
}
