import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { lettersRepository } from '../data';

export function useMarkLetterAsReadMutation() {
  return useMutation({
    mutationFn: (letterId: string) => lettersRepository.markAsRead(letterId),
    onError: () =>
      showToast.error({ title: "Couldn't mark that as read", message: 'Please try again.' }),
  });
}
