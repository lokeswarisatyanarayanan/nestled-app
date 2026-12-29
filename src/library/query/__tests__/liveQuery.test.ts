import { QueryClient, QueryObserver } from '@tanstack/react-query';

import { countLiveQueries, startLiveQuery, type LiveQuerySubscribe } from '../liveQuery';

interface FakeSource {
  subscribe: LiveQuerySubscribe<string[]>;
  emit: (data: string[]) => void;
  fail: (error: Error) => void;
  subscribeCount: () => number;
  activeCount: () => number;
}

function createFakeSource(): FakeSource {
  let subscribeCount = 0;
  const active = new Set<{ onData: (data: string[]) => void; onError: (error: Error) => void }>();

  return {
    subscribe: (onData, onError) => {
      subscribeCount += 1;
      const handlers = { onData, onError };
      active.add(handlers);
      return () => {
        active.delete(handlers);
      };
    },
    emit: data => [...active].forEach(handlers => handlers.onData(data)),
    fail: error => [...active].forEach(handlers => handlers.onError(error)),
    subscribeCount: () => subscribeCount,
    activeCount: () => active.size,
  };
}

function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { networkMode: 'always', retry: false, gcTime: Infinity } },
  });
}

const queryKey = ['cart', 'family-1', 'items'];

function observe(queryClient: QueryClient, source: FakeSource) {
  const observer = new QueryObserver<string[], Error>(queryClient, {
    queryKey,
    queryFn: () => startLiveQuery(queryClient, queryKey, source.subscribe),
    staleTime: Infinity,
  });
  const stopObserving = observer.subscribe(() => {});
  return { observer, stopObserving };
}

async function settle(): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 0));
}

describe('startLiveQuery', () => {
  it('resolves with the first snapshot', async () => {
    const queryClient = createQueryClient();
    const source = createFakeSource();
    const { observer } = observe(queryClient, source);

    expect(observer.getCurrentResult().isPending).toBe(true);

    source.emit(['milk']);
    await settle();

    expect(observer.getCurrentResult().data).toEqual(['milk']);
  });

  it('writes later snapshots into the query cache', async () => {
    const queryClient = createQueryClient();
    const source = createFakeSource();
    const { observer } = observe(queryClient, source);

    source.emit(['milk']);
    await settle();
    source.emit(['milk', 'rice']);

    expect(queryClient.getQueryData(queryKey)).toEqual(['milk', 'rice']);
    expect(observer.getCurrentResult().data).toEqual(['milk', 'rice']);
  });

  it('keeps one listener for a query key however many observers there are', async () => {
    const queryClient = createQueryClient();
    const source = createFakeSource();
    observe(queryClient, source);
    observe(queryClient, source);

    source.emit(['milk']);
    await settle();

    expect(source.subscribeCount()).toBe(1);
    expect(countLiveQueries(queryClient)).toBe(1);
  });

  it('stops listening when the query is removed from the cache', async () => {
    const queryClient = createQueryClient();
    const source = createFakeSource();
    const { stopObserving } = observe(queryClient, source);

    source.emit(['milk']);
    await settle();
    stopObserving();
    queryClient.removeQueries({ queryKey });

    expect(source.activeCount()).toBe(0);
    expect(countLiveQueries(queryClient)).toBe(0);
  });

  it('stops every listener when the query client is cleared', async () => {
    const queryClient = createQueryClient();
    const source = createFakeSource();
    observe(queryClient, source);

    source.emit(['milk']);
    await settle();
    queryClient.clear();

    expect(source.activeCount()).toBe(0);
  });

  it('rejects the query when the first snapshot is an error', async () => {
    const queryClient = createQueryClient();
    const source = createFakeSource();
    const { observer } = observe(queryClient, source);

    source.fail(new Error('permission-denied'));
    await settle();

    expect(observer.getCurrentResult().isError).toBe(true);
    expect(observer.getCurrentResult().error?.message).toBe('permission-denied');
    expect(source.activeCount()).toBe(0);
    expect(countLiveQueries(queryClient)).toBe(0);
  });

  it('drops the listener and refetches when a later snapshot is an error', async () => {
    const queryClient = createQueryClient();
    const source = createFakeSource();
    const { observer } = observe(queryClient, source);

    source.emit(['milk']);
    await settle();
    source.fail(new Error('unavailable'));
    await settle();

    expect(source.subscribeCount()).toBe(2);
    expect(source.activeCount()).toBe(1);

    source.emit(['milk', 'rice']);
    await settle();

    expect(observer.getCurrentResult().data).toEqual(['milk', 'rice']);
  });

  it('shows the error and recovers on retry when the refetch fails too', async () => {
    const queryClient = createQueryClient();
    const source = createFakeSource();
    const { observer } = observe(queryClient, source);

    source.emit(['milk']);
    await settle();
    source.fail(new Error('unavailable'));
    await settle();
    source.fail(new Error('permission-denied'));
    await settle();

    expect(observer.getCurrentResult().isError).toBe(true);
    expect(observer.getCurrentResult().data).toEqual(['milk']);

    const retry = observer.refetch();
    source.emit(['rice']);
    await retry;

    expect(observer.getCurrentResult().isError).toBe(false);
    expect(observer.getCurrentResult().data).toEqual(['rice']);
  });
});
