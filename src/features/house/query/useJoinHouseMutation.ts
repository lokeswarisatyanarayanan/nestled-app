import { useMutation } from '@tanstack/react-query';

import { houseRepository } from '../data/houseRepository';
import type { JoinRequest } from '../domain/HouseRepository';

export function useJoinHouseMutation() {
  return useMutation({
    mutationFn: (request: JoinRequest) => houseRepository.joinHouse(request),
  });
}
