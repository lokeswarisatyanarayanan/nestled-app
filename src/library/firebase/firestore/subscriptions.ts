import {
  collection,
  doc,
  onSnapshot,
  query as buildQuery,
  type QueryConstraint,
  type Unsubscribe,
} from '@react-native-firebase/firestore';

import { database } from './database';
import type { WithId } from './types';

export type { Unsubscribe };

export function subscribeToQuery<T>(
  path: string,
  constraints: QueryConstraint[],
  onData: (documents: WithId<T>[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  return onSnapshot(
    buildQuery(collection(database, path), ...constraints),
    snapshot => {
      onData(
        snapshot.docs.map(documentSnapshot => ({
          id: documentSnapshot.id,
          ...(documentSnapshot.data() as T),
        })),
      );
    },
    onError,
  );
}

export function subscribeToDocument<T>(
  path: string,
  id: string,
  onData: (document: WithId<T> | null) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  return onSnapshot(
    doc(database, path, id),
    snapshot => {
      onData(snapshot.exists() ? { id: snapshot.id, ...(snapshot.data() as T) } : null);
    },
    onError,
  );
}
