import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { restartLiveQueriesAbout, stopLiveQueriesAbout } from '@/library/query/liveQueryScope';
import { useSessionState } from '@/library/session/useSessionState';

import { signedInPersonQueryOptions } from './signedInPersonQueryOptions';
import { houseRepository } from '../data/houseRepository';

export function useSignOutMutation() {
  const queryClient = useQueryClient();
  const { session } = useSessionState();
  const person = useQuery(signedInPersonQueryOptions()).data ?? null;

  return useMutation({
    mutationFn: async () => {
      const ids = [person?.userId ?? '', session?.familyId ?? ''];
      stopLiveQueriesAbout(queryClient, ids);
      try {
        await houseRepository.signOut();
      } catch (error) {
        restartLiveQueriesAbout(queryClient, ids);
        throw error;
      }
    },
  });
}
