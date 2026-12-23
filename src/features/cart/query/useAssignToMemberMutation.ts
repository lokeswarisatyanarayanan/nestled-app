import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { cartRepository } from '../data';

export function useAssignToMemberMutation() {
  return useMutation({
    mutationFn: ({ itemIds, memberId }: { itemIds: string[]; memberId: string }) =>
      cartRepository.assignToMember(itemIds, memberId),
    onError: () =>
      showToast.error({ title: "Couldn't share those items", message: 'Please try again.' }),
  });
}
