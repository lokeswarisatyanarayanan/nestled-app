import { useMutation } from '@tanstack/react-query';

import { houseRepository } from '../data/houseRepository';
import type { House } from '../domain/House';

export function useMakeNewCodeMutation() {
  return useMutation({
    mutationFn: (house: House) => houseRepository.makeNewCode(house),
  });
}
