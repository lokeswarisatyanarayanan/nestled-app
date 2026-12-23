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
  type StoredDocument,
} from './databaseTypes';
import { replaceServerTimes } from './documentValues';

const ESTIMATE_PENDING_TIMES = { serverTimestamps: 'estimate' } as const;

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
    onError: (error: Error) => void,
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
      onError,
    );
  },

  subscribeToDocument<Fields>(
    collection: string,
    id: string,
    onData: (document: StoredDocument<Fields> | null) => void,
    onError: (error: Error) => void,
  ) {
    return onSnapshot(
      documentReference(collection, id),
      snapshot => {
        onData(
          snapshot.exists()
            ? toStored<Fields>(snapshot.id, snapshot.data(ESTIMATE_PENDING_TIMES))
            : null,
        );
      },
      onError,
    );
  },

  async getDocument<Fields>(collection: string, id: string) {
    const snapshot = await getDoc(documentReference(collection, id));
    return snapshot.exists()
      ? toStored<Fields>(snapshot.id, snapshot.data(ESTIMATE_PENDING_TIMES))
      : null;
  },

  async setDocument(collection: string, id: string, data: DocumentData, options) {
    if (options?.merge) {
      await setDoc(documentReference(collection, id), toFirestoreData(data), { merge: true });
      return;
    }
    await setDoc(documentReference(collection, id), toFirestoreData(data));
  },

  async updateDocument(collection: string, id: string, data: DocumentData) {
    await updateDoc(documentReference(collection, id), toFirestoreData(data));
  },

  async deleteDocument(collection: string, id: string) {
    await deleteDoc(documentReference(collection, id));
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

    return batch.commit();
  },
};
