export type DocumentData = Record<string, unknown>;

export type StoredDocument<Fields> = Fields & { id: string };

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

export interface BatchWriter {
  set(collection: string, id: string, data: DocumentData, options?: SetOptions): void;
  update(collection: string, id: string, data: DocumentData): void;
  delete(collection: string, id: string): void;
}

export interface Database {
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
