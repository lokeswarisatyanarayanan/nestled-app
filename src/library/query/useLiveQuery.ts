import {
  useQuery,
  useQueryClient,
  type QueryKey,
  type UseQueryResult,
} from '@tanstack/react-query';

import { startLiveQuery, type LiveQuerySubscribe } from './liveQuery';

interface UseLiveQueryOptions<TData> {
  queryKey: QueryKey;
  subscribe: LiveQuerySubscribe<TData>;
  enabled?: boolean;
}

export function useLiveQuery<TData>({
  queryKey,
  subscribe,
  enabled = true,
}: UseLiveQueryOptions<TData>): UseQueryResult<TData, Error> {
  const queryClient = useQueryClient();

  return useQuery<TData, Error>({
    queryKey,
    queryFn: () => startLiveQuery(queryClient, queryKey, subscribe),
    staleTime: Infinity,
    enabled,
  });
}
