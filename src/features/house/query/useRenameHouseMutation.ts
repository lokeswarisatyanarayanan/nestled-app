import { useMutation } from '@tanstack/react-query';

import { houseRepository } from '../data/houseRepository';
import type { House } from '../domain/House';

interface RenameRequest {
  house: House;
  name: string;
}

export function useRenameHouseMutation() {
  return useMutation({
    mutationFn: ({ house, name }: RenameRequest) => houseRepository.renameHouse(house, name),
  });
}
