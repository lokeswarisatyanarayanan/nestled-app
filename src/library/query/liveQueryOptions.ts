import { queryOptions, type QueryKey } from '@tanstack/react-query';

import { isPermissionDenied } from '@/library/error/errorCodes';

import { startLiveQuery, type LiveQuerySubscribe } from './liveQuery';

export const PERMISSION_RETRIES = 5;
export const PERMISSION_RETRY_MILLISECONDS = 1000;
const OTHER_RETRIES = 1;

function shouldTryAgain(failureCount: number, error: Error): boolean {
  return failureCount < (isPermissionDenied(error) ? PERMISSION_RETRIES : OTHER_RETRIES);
}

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
    retry: shouldTryAgain,
    retryDelay: PERMISSION_RETRY_MILLISECONDS,
  });
}
