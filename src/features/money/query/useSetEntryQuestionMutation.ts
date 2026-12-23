import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/design/components/feedback/showToast';

import { moneyEntriesRepository } from '../data/moneyEntriesRepository';

interface SetEntryQuestionInput {
  entryId: string;
  question: string | null;
}

export function useSetEntryQuestionMutation() {
  return useMutation({
    mutationFn: ({ entryId, question }: SetEntryQuestionInput) =>
      moneyEntriesRepository.setEntryQuestion(entryId, question),
    onError: () => showToast.error({ title: 'Could not send that. Try again.' }),
  });
}
