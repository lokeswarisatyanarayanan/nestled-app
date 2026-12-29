import {
  collection as collectionReference,
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  query as buildQuery,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type DocumentData as FirestoreDocumentData,
} from '@react-native-firebase/firestore';

import {
  SERVER_TIME,
  type BatchWriter,
  type Database,
  type DocumentData,
  type ListenOptions,
  type OnError,
  type StoredDocument,
} from './databaseTypes';
import { replaceServerTimes } from './documentValues';
import { toDatabaseError } from './firestoreErrors';

const ESTIMATE_PENDING_TIMES = { serverTimestamps: 'estimate' } as const;
const WITH_SAVED_CHANGES = { includeMetadataChanges: true } as const;

function reportTo(onError: OnError) {
  return (error: unknown) => onError(toDatabaseError(error));
}

async function translatingErrors<Result>(work: () => Promise<Result>): Promise<Result> {
  try {
    return await work();
  } catch (error) {
    throw toDatabaseError(error);
  }
}

function toFirestoreData(data: DocumentData): DocumentData {
  return replaceServerTimes(data, serverTimestamp());
}

interface TimestampLike {
  toDate: () => Date;
}

function isTimestampLike(value: unknown): value is TimestampLike {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { toDate?: unknown }).toDate === 'function'
  );
}

function convertTimestamps(value: unknown): unknown {
  if (isTimestampLike(value)) return value.toDate();
  if (Array.isArray(value)) return value.map(convertTimestamps);
  if (typeof value === 'object' && value !== null && !(value instanceof Date)) {
    const converted: Record<string, unknown> = {};
    Object.entries(value).forEach(([key, nestedValue]) => {
      converted[key] = convertTimestamps(nestedValue);
    });
    return converted;
  }
  return value;
}

function toStored<Fields>(
  id: string,
  data: FirestoreDocumentData | undefined,
): StoredDocument<Fields> {
  return { ...(convertTimestamps(data ?? {}) as Fields), id };
}

function documentReference(collection: string, id: string) {
  return doc(getFirestore(), collection, id);
}

export const firestoreDatabase: Database = {
  serverTime: SERVER_TIME,

  subscribeToQuery<Fields>(
    collection: string,
    filters: { field: string; equals: string | number | boolean }[],
    onData: (documents: StoredDocument<Fields>[]) => void,
    onError: OnError,
  ) {
    const constraints = filters.map(filter => where(filter.field, '==', filter.equals));
    return onSnapshot(
      buildQuery(collectionReference(getFirestore(), collection), ...constraints),
      snapshot => {
        onData(
          snapshot.docs.map(documentSnapshot =>
            toStored<Fields>(documentSnapshot.id, documentSnapshot.data(ESTIMATE_PENDING_TIMES)),
          ),
        );
      },
      reportTo(onError),
    );
  },

  subscribeToDocument<Fields>(
    collection: string,
    id: string,
    onData: (document: StoredDocument<Fields> | null) => void,
    onError: OnError,
    options?: ListenOptions,
  ) {
    const savedOnly = options?.savedOnly ?? false;
    return onSnapshot(
      documentReference(collection, id),
      savedOnly ? WITH_SAVED_CHANGES : {},
      snapshot => {
        if (savedOnly && snapshot.metadata.hasPendingWrites) return;
        if (savedOnly && !snapshot.exists() && snapshot.metadata.fromCache) return;
        onData(
          snapshot.exists()
            ? toStored<Fields>(snapshot.id, snapshot.data(ESTIMATE_PENDING_TIMES))
            : null,
        );
      },
      reportTo(onError),
    );
  },

  getDocument<Fields>(collection: string, id: string) {
    return translatingErrors(async () => {
      const snapshot = await getDoc(documentReference(collection, id));
      return snapshot.exists()
        ? toStored<Fields>(snapshot.id, snapshot.data(ESTIMATE_PENDING_TIMES))
        : null;
    });
  },

  setDocument(collection: string, id: string, data: DocumentData, options) {
    return translatingErrors(async () => {
      if (options?.merge) {
        await setDoc(documentReference(collection, id), toFirestoreData(data), { merge: true });
        return;
      }
      await setDoc(documentReference(collection, id), toFirestoreData(data));
    });
  },

  updateDocument(collection: string, id: string, data: DocumentData) {
    return translatingErrors(() =>
      updateDoc(documentReference(collection, id), toFirestoreData(data)),
    );
  },

  deleteDocument(collection: string, id: string) {
    return translatingErrors(() => deleteDoc(documentReference(collection, id)));
  },

  runBatch(write: (batch: BatchWriter) => void) {
    const batch = writeBatch(getFirestore());

    write({
      set(collection, id, data, options) {
        if (options?.merge) {
          batch.set(documentReference(collection, id), toFirestoreData(data), { merge: true });
          return;
        }
        batch.set(documentReference(collection, id), toFirestoreData(data));
      },
      update(collection, id, data) {
        batch.update(documentReference(collection, id), toFirestoreData(data));
      },
      delete(collection, id) {
        batch.delete(documentReference(collection, id));
      },
    });

    return translatingErrors(() => batch.commit());
  },
};
