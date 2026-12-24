import { useMutation, useQueryClient } from '@tanstack/react-query';

import { needsSignal } from '@/library/database/needsSignal';
import { restartLiveQueriesAbout, stopLiveQueriesAbout } from '@/library/query/liveQueryScope';

import { houseRepository } from '../data/houseRepository';
import type { House } from '../domain/House';

interface ChangeNameRequest {
  userId: string;
  name: string;
}

export function useChangeMyNameMutation() {
  return useMutation({
    mutationFn: ({ userId, name }: ChangeNameRequest) =>
      needsSignal(houseRepository.changeMyName(userId, name, true)),
  });
}

export function useSendPasswordLinkMutation() {
  return useMutation({
    mutationFn: () => needsSignal(houseRepository.sendPasswordLink()),
  });
}

interface DeleteAccountRequest {
  house: House;
  userId: string;
}

export function useDeleteMyAccountMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ house, userId }: DeleteAccountRequest) => {
      const ids = [userId, house.familyId];
      stopLiveQueriesAbout(queryClient, ids);
      try {
        await needsSignal(houseRepository.deleteMyAccount(house, userId));
      } catch (error) {
        restartLiveQueriesAbout(queryClient, ids);
        throw error;
      }
    },
  });
}
