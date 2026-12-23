import { useMutation } from '@tanstack/react-query';

import { houseRepository } from '../data/houseRepository';
import type { House } from '../domain/House';

interface LeaveRequest {
  house: House;
  userId: string;
}

export function useLeaveHouseMutation() {
  return useMutation({
    mutationFn: ({ house, userId }: LeaveRequest) => houseRepository.leaveHouse(house, userId),
  });
}
