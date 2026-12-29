import { QueryClient, QueryObserver } from '@tanstack/react-query';

import { countLiveQueries } from '../liveQuery';
import { liveQueryOptions } from '../liveQueryOptions';

function settle(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 0));
}

function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { networkMode: 'always', retry: false, gcTime: Infinity } },
  });
}

describe('liveQueryOptions', () => {
  it('keeps the key, the listener and the data together', async () => {
    const queryClient = createQueryClient();
    let emit: (names: string[]) => void = () => undefined;
    const options = liveQueryOptions<string[]>({
      queryKey: ['groceries', 'ours', 'list'],
      subscribe: onData => {
        emit = onData;
        return () => undefined;
      },
    });
    const observer = new QueryObserver(queryClient, options);
    const stopObserving = observer.subscribe(() => undefined);

    emit(['Milk']);
    await settle();
    expect(observer.getCurrentResult().data).toEqual(['Milk']);

    emit(['Milk', 'Bread']);
    expect(queryClient.getQueryData(options.queryKey)).toEqual(['Milk', 'Bread']);
    expect(countLiveQueries(queryClient)).toBe(1);
    stopObserving();
  });

  it('never goes stale, so it does not refetch on its own', () => {
    const options = liveQueryOptions<string[]>({
      queryKey: ['groceries', 'ours', 'list'],
      subscribe: () => () => undefined,
    });

    expect(options.staleTime).toBe(Infinity);
  });

  it('stops listening when the query leaves the cache', async () => {
    const queryClient = createQueryClient();
    let stopCount = 0;
    const options = liveQueryOptions<string[]>({
      queryKey: ['groceries', 'ours', 'list'],
      subscribe: onData => {
        onData([]);
        return () => {
          stopCount += 1;
        };
      },
    });

    await queryClient.fetchQuery(options);
    queryClient.removeQueries({ queryKey: options.queryKey });

    expect(stopCount).toBe(1);
  });
});
