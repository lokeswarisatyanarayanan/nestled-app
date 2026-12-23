import { queryOptions, type QueryKey } from '@tanstack/react-query';

import { startLiveQuery, type LiveQuerySubscribe } from './liveQuery';

interface LiveQueryOptionsInput<TData, TQueryKey extends QueryKey> {
  queryKey: TQueryKey;
  subscribe: LiveQuerySubscribe<TData>;
}

export function liveQueryOptions<TData, TQueryKey extends QueryKey = QueryKey>({
  queryKey,
  subscribe,
}: LiveQueryOptionsInput<TData, TQueryKey>) {
  return queryOptions<TData, Error, TData, TQueryKey>({
    queryKey,
    queryFn: ({ client }) => startLiveQuery<TData>(client, queryKey, subscribe),
    staleTime: Infinity,
  });
}
