import { AppError } from '@/library/error/AppError';

import type {
  BatchWriter,
  Database,
  DocumentData,
  OnError,
  QueryFilter,
  SetOptions,
  StoredDocument,
} from './databaseTypes';
import { SERVER_TIME } from './databaseTypes';
import { assertNoUndefinedValues, copyValue, replaceServerTimes } from './documentValues';

type Collections = Map<string, Map<string, DocumentData>>;

interface Subscriber {
  collection: string;
  deliver: () => void;
  onError: OnError;
}

type PendingWrite =
  | { kind: 'set'; collection: string; id: string; data: DocumentData; merge: boolean }
  | { kind: 'update'; collection: string; id: string; data: DocumentData }
  | { kind: 'delete'; collection: string; id: string };

export interface MemoryAccess {
  kind: 'read' | 'write';
  collection: string;
  id: string | null;
}

export type MemoryAccessRule = (access: MemoryAccess) => boolean;

function permissionDenied(access: MemoryAccess): AppError {
  return new AppError({
    code: 'PERMISSION_DENIED',
    message: `Not allowed to ${access.kind} ${access.collection}/${access.id ?? '*'}`,
  });
}

export interface MemoryDatabase extends Database {
  setAccessRule(rule: MemoryAccessRule | null): void;
  seed(collection: string, documents: StoredDocument<DocumentData>[]): void;
  clear(): void;
  setLoadingDelay(milliseconds: number): void;
  setFailure(error: Error | null): void;
}

function matchesFilters(data: DocumentData, filters: QueryFilter[]): boolean {
  return filters.every(filter => data[filter.field] === filter.equals);
}

function copyCollections(collections: Collections): Collections {
  const copy: Collections = new Map();
  collections.forEach((documents, name) => {
    copy.set(name, new Map(documents));
  });
  return copy;
}

function documentsOf(collections: Collections, collection: string): Map<string, DocumentData> {
  const existing = collections.get(collection);
  if (existing) return existing;

  const created = new Map<string, DocumentData>();
  collections.set(collection, created);
  return created;
}

function applyWrite(collections: Collections, write: PendingWrite, now: Date): void {
  const documents = documentsOf(collections, write.collection);

  if (write.kind === 'delete') {
    documents.delete(write.id);
    return;
  }

  assertNoUndefinedValues(write.collection, write.id, write.data);
  const data = copyValue(replaceServerTimes(write.data, now));
  const current = documents.get(write.id);

  if (write.kind === 'update') {
    if (!current) {
      throw new AppError({
        code: 'NOT_FOUND',
        message: `Cannot update ${write.collection}/${write.id} because it does not exist`,
      });
    }
    documents.set(write.id, { ...current, ...data });
    return;
  }

  documents.set(write.id, write.merge && current ? { ...current, ...data } : data);
}

export function createMemoryDatabase(): MemoryDatabase {
  let collections: Collections = new Map();
  let loadingDelay = 0;
  let failure: Error | null = null;
  let accessRule: MemoryAccessRule | null = null;

  function denialOf(access: MemoryAccess): AppError | null {
    return accessRule && !accessRule(access) ? permissionDenied(access) : null;
  }
  const subscribers = new Set<Subscriber>();

  function toStored<Fields>(id: string, data: DocumentData): StoredDocument<Fields> {
    return { ...(copyValue(data) as Fields), id };
  }

  function notify(changedCollections: Set<string>): void {
    [...subscribers]
      .filter(subscriber => changedCollections.has(subscriber.collection))
      .forEach(subscriber => subscriber.deliver());
  }

  function commit(writes: PendingWrite[]): Promise<void> {
    if (failure) return Promise.reject(failure);

    const denial = writes
      .map(write => denialOf({ kind: 'write', collection: write.collection, id: write.id }))
      .find(Boolean);
    if (denial) return Promise.reject(denial);

    try {
      const workingCopy = copyCollections(collections);
      const now = new Date();
      writes.forEach(write => applyWrite(workingCopy, write, now));
      collections = workingCopy;
    } catch (error) {
      return Promise.reject(error);
    }

    notify(new Set(writes.map(write => write.collection)));
    return Promise.resolve();
  }

  function subscribe(collection: string, id: string | null, deliver: () => void, onError: OnError) {
    const subscriber: Subscriber = { collection, deliver, onError };
    let isListening = true;

    const start = () => {
      if (!isListening) return;
      const refusal = failure ?? denialOf({ kind: 'read', collection, id });
      if (refusal) {
        onError(refusal);
        return;
      }
      subscribers.add(subscriber);
      deliver();
    };

    const timer = setTimeout(start, loadingDelay);

    return () => {
      isListening = false;
      clearTimeout(timer);
      subscribers.delete(subscriber);
    };
  }

  function waitForLoading(): Promise<void> {
    if (failure) return Promise.reject(failure);
    return new Promise(resolve => setTimeout(resolve, loadingDelay));
  }

  return {
    serverTime: SERVER_TIME,

    subscribeToQuery<Fields>(
      collection: string,
      filters: QueryFilter[],
      onData: (documents: StoredDocument<Fields>[]) => void,
      onError: OnError,
    ) {
      const deliver = () => {
        const matching: StoredDocument<Fields>[] = [];
        documentsOf(collections, collection).forEach((data, id) => {
          if (matchesFilters(data, filters)) matching.push(toStored<Fields>(id, data));
        });
        onData(matching);
      };
      return subscribe(collection, null, deliver, onError);
    },

    subscribeToDocument<Fields>(
      collection: string,
      id: string,
      onData: (document: StoredDocument<Fields> | null) => void,
      onError: OnError,
    ) {
      const deliver = () => {
        const data = documentsOf(collections, collection).get(id);
        onData(data ? toStored<Fields>(id, data) : null);
      };
      return subscribe(collection, id, deliver, onError);
    },

    async getDocument<Fields>(collection: string, id: string) {
      await waitForLoading();
      const denial = denialOf({ kind: 'read', collection, id });
      if (denial) throw denial;
      const data = documentsOf(collections, collection).get(id);
      return data ? toStored<Fields>(id, data) : null;
    },

    setDocument(collection: string, id: string, data: DocumentData, options?: SetOptions) {
      return commit([{ kind: 'set', collection, id, data, merge: options?.merge ?? false }]);
    },

    updateDocument(collection: string, id: string, data: DocumentData) {
      return commit([{ kind: 'update', collection, id, data }]);
    },

    deleteDocument(collection: string, id: string) {
      return commit([{ kind: 'delete', collection, id }]);
    },

    runBatch(write: (batch: BatchWriter) => void) {
      const writes: PendingWrite[] = [];
      write({
        set: (collection, id, data, options) =>
          writes.push({ kind: 'set', collection, id, data, merge: options?.merge ?? false }),
        update: (collection, id, data) => writes.push({ kind: 'update', collection, id, data }),
        delete: (collection, id) => writes.push({ kind: 'delete', collection, id }),
      });
      return commit(writes);
    },

    seed(collection: string, documents: StoredDocument<DocumentData>[]) {
      const target = documentsOf(collections, collection);
      documents.forEach(({ id, ...data }) => {
        assertNoUndefinedValues(collection, id, data);
        target.set(id, copyValue(replaceServerTimes(data, new Date())));
      });
      notify(new Set([collection]));
    },

    clear() {
      const changedCollections = new Set(collections.keys());
      collections = new Map();
      notify(changedCollections);
    },

    setAccessRule(rule: MemoryAccessRule | null) {
      accessRule = rule;
    },

    setLoadingDelay(milliseconds: number) {
      loadingDelay = milliseconds;
    },

    setFailure(error: Error | null) {
      failure = error;
      if (!error) return;
      [...subscribers].forEach(subscriber => {
        subscribers.delete(subscriber);
        subscriber.onError(error);
      });
    },
  };
}

export const memoryDatabase = createMemoryDatabase();
