import { useMutation } from '@tanstack/react-query';

import { houseRepository } from '../data/houseRepository';
import type { NewHouse } from '../domain/HouseRepository';

export function useCreateHouseMutation() {
  return useMutation({
    mutationFn: (newHouse: NewHouse) => houseRepository.createHouse(newHouse),
  });
}
