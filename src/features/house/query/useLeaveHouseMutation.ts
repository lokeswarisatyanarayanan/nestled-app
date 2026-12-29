import { useMutation, useQueryClient } from '@tanstack/react-query';

import { needsSignal } from '@/library/database/needsSignal';
import { restartLiveQueriesAbout, stopLiveQueriesAbout } from '@/library/query/liveQueryScope';

import { houseKeys } from './houseKeys';
import { houseRepository } from '../data/houseRepository';
import type { House } from '../domain/House';

interface LeaveRequest {
  house: House;
  userId: string;
}

export function useLeaveHouseMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ house, userId }: LeaveRequest) => {
      stopLiveQueriesAbout(queryClient, [house.familyId]);
      try {
        await needsSignal(houseRepository.leaveHouse(house, userId));
      } catch (error) {
        restartLiveQueriesAbout(queryClient, [house.familyId]);
        throw error;
      }
    },
    onSuccess: (_nothing, { userId }) =>
      queryClient.setQueryData(houseKeys.membership(userId), null),
  });
}
