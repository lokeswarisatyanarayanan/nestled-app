import { QueryClient, QueryObserver } from '@tanstack/react-query';

import { AppError } from '@/library/error/AppError';

import { countLiveQueries } from '../liveQuery';
import {
  liveQueryOptions,
  PERMISSION_RETRIES,
  PERMISSION_RETRY_MILLISECONDS,
} from '../liveQueryOptions';
import {
  forgetQueriesAbout,
  restartLiveQueriesAbout,
  stopLiveQueriesAbout,
} from '../liveQueryScope';

const NOT_ALLOWED = new AppError({ code: 'PERMISSION_DENIED', message: 'not a member yet' });

function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { networkMode: 'always', gcTime: Infinity } },
  });
}

function settle(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 0));
}

function listOptions(familyId: string, stopped: string[] = []) {
  return liveQueryOptions<string[]>({
    queryKey: ['groceries', familyId, 'listItems'],
    subscribe: onData => {
      onData([`milk of ${familyId}`]);
      return () => stopped.push(familyId);
    },
  });
}

describe('listening before the server has saved the member', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('tries again for a few seconds, then shows the data', async () => {
    const queryClient = createQueryClient();
    let attempts = 0;
    const options = liveQueryOptions<string[]>({
      queryKey: ['house', 'ours', 'members'],
      subscribe: (onData, onError) => {
        attempts += 1;
        if (attempts < 3) onError(NOT_ALLOWED);
        else onData(['Mara']);
        return () => undefined;
      },
    });
    const observer = new QueryObserver(queryClient, options);
    const stopObserving = observer.subscribe(() => undefined);

    await jest.advanceTimersByTimeAsync(PERMISSION_RETRY_MILLISECONDS * 2);

    expect(attempts).toBe(3);
    expect(observer.getCurrentResult().data).toEqual(['Mara']);
    expect(observer.getCurrentResult().isError).toBe(false);
    stopObserving();
  });

  it('stops trying after a few seconds, so nothing spins for ever', async () => {
    const queryClient = createQueryClient();
    let attempts = 0;
    const options = liveQueryOptions<string[]>({
      queryKey: ['house', 'ours', 'members'],
      subscribe: (_onData, onError) => {
        attempts += 1;
        onError(NOT_ALLOWED);
        return () => undefined;
      },
    });
    const observer = new QueryObserver(queryClient, options);
    const stopObserving = observer.subscribe(() => undefined);

    await jest.advanceTimersByTimeAsync(PERMISSION_RETRY_MILLISECONDS * (PERMISSION_RETRIES + 2));

    expect(attempts).toBe(PERMISSION_RETRIES + 1);
    expect(observer.getCurrentResult().isPending).toBe(false);
    expect(observer.getCurrentResult().isError).toBe(true);
    stopObserving();
  });
});

describe('leaving a house or signing out', () => {
  it('stops the listeners of that house first and keeps what is on screen', async () => {
    const queryClient = createQueryClient();
    const stopped: string[] = [];
    await queryClient.fetchQuery(listOptions('ours', stopped));
    await queryClient.fetchQuery(listOptions('theirs', stopped));

    stopLiveQueriesAbout(queryClient, ['ours', '']);

    expect(stopped).toEqual(['ours']);
    expect(countLiveQueries(queryClient)).toBe(1);
    expect(queryClient.getQueryData(['groceries', 'ours', 'listItems'])).toEqual(['milk of ours']);
  });

  it('clears the cached data of that house, so the next person never sees it', async () => {
    const queryClient = createQueryClient();
    await queryClient.fetchQuery(listOptions('ours'));
    await queryClient.fetchQuery(listOptions('theirs'));

    forgetQueriesAbout(queryClient, ['ours']);

    expect(queryClient.getQueryData(['groceries', 'ours', 'listItems'])).toBeUndefined();
    expect(queryClient.getQueryData(['groceries', 'theirs', 'listItems'])).toEqual([
      'milk of theirs',
    ]);
    expect(countLiveQueries(queryClient)).toBe(1);
  });

  it('shows no error when the server refuses a listener that was already stopped', async () => {
    const queryClient = createQueryClient();
    let refuse: (error: Error) => void = () => undefined;
    const options = liveQueryOptions<string[]>({
      queryKey: ['groceries', 'ours', 'listItems'],
      subscribe: (onData, onError) => {
        let isListening = true;
        refuse = error => {
          if (isListening) onError(error);
        };
        onData(['milk']);
        return () => {
          isListening = false;
        };
      },
    });
    const observer = new QueryObserver(queryClient, options);
    const stopObserving = observer.subscribe(() => undefined);
    await settle();

    stopLiveQueriesAbout(queryClient, ['ours']);
    refuse(NOT_ALLOWED);
    await settle();

    expect(observer.getCurrentResult().isError).toBe(false);
    expect(observer.getCurrentResult().data).toEqual(['milk']);
    stopObserving();
  });

  it('starts listening again when leaving did not work', async () => {
    const queryClient = createQueryClient();
    const observer = new QueryObserver(queryClient, listOptions('ours'));
    const stopObserving = observer.subscribe(() => undefined);
    await settle();
    stopLiveQueriesAbout(queryClient, ['ours']);
    expect(countLiveQueries(queryClient)).toBe(0);

    restartLiveQueriesAbout(queryClient, ['ours']);
    await settle();

    expect(countLiveQueries(queryClient)).toBe(1);
    stopObserving();
  });
});
