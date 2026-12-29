import { useMutation, useQueryClient } from '@tanstack/react-query';

import { houseKeys } from './houseKeys';
import { houseRepository } from '../data/houseRepository';
import { houseMemberFor } from '../domain/HouseMember';
import type { NewHouse } from '../domain/HouseRepository';

export function useCreateHouseMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newHouse: NewHouse) => houseRepository.createHouse(newHouse),
    onSuccess: (house, { person }) =>
      queryClient.setQueryData(houseKeys.membership(person.userId), houseMemberFor(person, house)),
  });
}
