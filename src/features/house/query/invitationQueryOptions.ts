import { queryOptions } from '@tanstack/react-query';

import { houseKeys } from './houseKeys';
import { houseRepository } from '../data/houseRepository';

export function invitationQueryOptions(code: string, userId: string) {
  return queryOptions({
    queryKey: houseKeys.invitation(code, userId),
    queryFn: () => houseRepository.findInvitation(code, userId),
    staleTime: 0,
    gcTime: 0,
    retry: false,
  });
}
