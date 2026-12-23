import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query as buildQuery,
  where,
  orderBy,
  limit,
  startAfter,
  endBefore,
  type DocumentData,
  type QueryConstraint,
  type QueryDocumentSnapshot,
  type QuerySnapshot,
} from '@react-native-firebase/firestore';

export type WithId<T> = T & { id: string };

const db = getFirestore();

function mapSnapshot<T>(snapshot: QuerySnapshot): WithId<T>[] {
  return snapshot.docs.map((docSnap: QueryDocumentSnapshot) => ({
    id: docSnap.id,
    ...(docSnap.data() as T),
  }));
}

export async function getCollection<T>(path: string): Promise<WithId<T>[]> {
  const snapshot = await getDocs(collection(db, path));
  return mapSnapshot<T>(snapshot);
}

export async function getDocById<T>(path: string, id: string): Promise<WithId<T> | null> {
  const docSnap = await getDoc(doc(db, path, id));
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...(docSnap.data() as T) };
}

export async function addDocument<T extends DocumentData>(path: string, data: T): Promise<string> {
  const docRef = await addDoc(collection(db, path), data);
  return docRef.id;
}

export async function updateDocument(
  path: string,
  id: string,
  data: Partial<DocumentData>,
): Promise<void> {
  await updateDoc(doc(db, path, id), data);
}

export async function deleteDocument(path: string, id: string): Promise<void> {
  await deleteDoc(doc(db, path, id));
}

export async function queryCollection<T>(
  path: string,
  constraints: QueryConstraint[],
): Promise<WithId<T>[]> {
  const q = buildQuery(collection(db, path), ...constraints);
  const snapshot = await getDocs(q);
  return mapSnapshot<T>(snapshot);
}

export const queryHelpers = { where, orderBy, limit, startAfter, endBefore };
