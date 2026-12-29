import { hashKey, type QueryClient, type QueryKey } from '@tanstack/react-query';

export type StopListening = () => void;

export type LiveQuerySubscribe<TData> = (
  onData: (data: TData) => void,
  onError: (error: Error) => void,
) => StopListening;

const listenersByQueryClient = new WeakMap<QueryClient, Map<string, StopListening>>();

function getListeners(queryClient: QueryClient): Map<string, StopListening> {
  const existingListeners = listenersByQueryClient.get(queryClient);
  if (existingListeners) return existingListeners;

  const listeners = new Map<string, StopListening>();
  listenersByQueryClient.set(queryClient, listeners);

  queryClient.getQueryCache().subscribe(event => {
    if (event.type === 'removed') {
      stopLiveQuery(queryClient, event.query.queryHash);
    }
  });

  return listeners;
}

export function stopLiveQuery(queryClient: QueryClient, queryHash: string): void {
  const listeners = getListeners(queryClient);
  const stopListening = listeners.get(queryHash);
  if (!stopListening) return;

  listeners.delete(queryHash);
  stopListening();
}

export function countLiveQueries(queryClient: QueryClient): number {
  return getListeners(queryClient).size;
}

export function startLiveQuery<TData>(
  queryClient: QueryClient,
  queryKey: QueryKey,
  subscribe: LiveQuerySubscribe<TData>,
): Promise<TData> {
  const queryHash = hashKey(queryKey);
  const listeners = getListeners(queryClient);

  stopLiveQuery(queryClient, queryHash);

  return new Promise<TData>((resolve, reject) => {
    let hasFirstSnapshot = false;
    let hasFailed = false;

    const stopListening = subscribe(
      data => {
        if (hasFailed) return;

        if (!hasFirstSnapshot) {
          hasFirstSnapshot = true;
          resolve(data);
          return;
        }

        queryClient.setQueryData(queryKey, data);
      },
      error => {
        if (hasFailed) return;
        hasFailed = true;

        if (listeners.get(queryHash) === stopListening) {
          stopLiveQuery(queryClient, queryHash);
        }

        if (!hasFirstSnapshot) {
          reject(error);
          return;
        }

        queryClient.invalidateQueries({ queryKey, exact: true });
      },
    );

    if (hasFailed) {
      stopListening();
      return;
    }

    listeners.set(queryHash, stopListening);
  });
}
