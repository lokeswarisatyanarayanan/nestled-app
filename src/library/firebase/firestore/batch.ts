import {
  doc,
  writeBatch,
  type DocumentData,
  type SetOptions,
} from '@react-native-firebase/firestore';

import { database } from './database';

export interface BatchWriter {
  set<T extends DocumentData>(path: string, id: string, data: T, options?: SetOptions): void;
  update(path: string, id: string, data: DocumentData): void;
  delete(path: string, id: string): void;
}

export function commitBatch(write: (batch: BatchWriter) => void): Promise<void> {
  const batch = writeBatch(database);

  write({
    set(path, id, data, options) {
      const reference = doc(database, path, id);
      if (options) {
        batch.set(reference, data, options);
      } else {
        batch.set(reference, data);
      }
    },
    update(path, id, data) {
      batch.update(doc(database, path, id), data);
    },
    delete(path, id) {
      batch.delete(doc(database, path, id));
    },
  });

  return batch.commit();
}
