export type DocumentData = Record<string, unknown>;

export type StoredDocument<Fields> = Fields & { id: string };

export interface ServerTimeValue {
  readonly isNestledServerTime: true;
}

export const SERVER_TIME: ServerTimeValue = Object.freeze({ isNestledServerTime: true });

export function isServerTime(value: unknown): value is ServerTimeValue {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { isNestledServerTime?: unknown }).isNestledServerTime === true
  );
}

export type FilterValue = string | number | boolean;

export interface QueryFilter {
  field: string;
  equals: FilterValue;
}

export type StopListening = () => void;

export type OnData<Data> = (data: Data) => void;

export type OnError = (error: Error) => void;

export interface SetOptions {
  merge?: boolean;
}

export interface ListenOptions {
  savedOnly?: boolean;
}

export interface BatchWriter {
  set(collection: string, id: string, data: DocumentData, options?: SetOptions): void;
  update(collection: string, id: string, data: DocumentData): void;
  delete(collection: string, id: string): void;
}

export interface Database {
  readonly serverTime: ServerTimeValue;
  subscribeToQuery<Fields>(
    collection: string,
    filters: QueryFilter[],
    onData: OnData<StoredDocument<Fields>[]>,
    onError: OnError,
  ): StopListening;
  subscribeToDocument<Fields>(
    collection: string,
    id: string,
    onData: OnData<StoredDocument<Fields> | null>,
    onError: OnError,
    options?: ListenOptions,
  ): StopListening;
  getDocument<Fields>(collection: string, id: string): Promise<StoredDocument<Fields> | null>;
  setDocument(
    collection: string,
    id: string,
    data: DocumentData,
    options?: SetOptions,
  ): Promise<void>;
  updateDocument(collection: string, id: string, data: DocumentData): Promise<void>;
  deleteDocument(collection: string, id: string): Promise<void>;
  runBatch(write: (batch: BatchWriter) => void): Promise<void>;
}
