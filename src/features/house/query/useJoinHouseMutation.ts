import { useMutation, useQueryClient } from '@tanstack/react-query';

import { houseKeys } from './houseKeys';
import { houseRepository } from '../data/houseRepository';
import { houseMemberFor } from '../domain/HouseMember';
import type { JoinRequest } from '../domain/HouseRepository';

export function useComeBackInMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: JoinRequest) => houseRepository.comeBackIn(request),
    onSuccess: (house, { person }) =>
      queryClient.setQueryData(houseKeys.membership(person.userId), houseMemberFor(person, house)),
  });
}

export function useJoinHouseMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: JoinRequest) => houseRepository.joinHouse(request),
    onSuccess: (house, { person }) =>
      queryClient.setQueryData(houseKeys.membership(person.userId), houseMemberFor(person, house)),
  });
}
