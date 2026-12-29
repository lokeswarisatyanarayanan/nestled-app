import type { Query, QueryClient } from '@tanstack/react-query';

import { stopLiveQuery } from './liveQuery';

function isAbout(ids: string[]) {
  const wanted = ids.filter(id => id !== '');
  return (query: Query) => query.queryKey.some(part => wanted.includes(part as string));
}

export function stopLiveQueriesAbout(queryClient: QueryClient, ids: string[]): void {
  queryClient
    .getQueryCache()
    .findAll({ predicate: isAbout(ids) })
    .forEach(query => stopLiveQuery(queryClient, query.queryHash));
}

export function restartLiveQueriesAbout(queryClient: QueryClient, ids: string[]): void {
  void queryClient.invalidateQueries({ predicate: isAbout(ids) });
}

export function forgetQueriesAbout(queryClient: QueryClient, ids: string[]): void {
  stopLiveQueriesAbout(queryClient, ids);
  queryClient.removeQueries({ predicate: isAbout(ids) });
}
