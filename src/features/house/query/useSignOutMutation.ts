import { useMutation, useQueryClient } from '@tanstack/react-query';

import { houseRepository } from '../data/houseRepository';

export function useSignOutMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => houseRepository.signOut(),
    onSuccess: () => queryClient.clear(),
  });
}
