import {
  addDocument,
  deleteDocument,
  queryCollection,
  updateDocument,
  queryHelpers,
} from '@/library/firebase/firestore/client';
import type { QueryConstraint } from '@react-native-firebase/firestore';

import type { Letter, ILettersRepository, CreateLetterInput } from '../../domain';

const COLLECTION = 'letters';

interface FirestoreLetter {
  title: string;
  body: string;
  fromMemberId: string;
  fromMemberName: string;
  familyId: string;
  status: 'unread' | 'read';
  createdAt: Date;
  updatedAt: Date;
}

function toDate(value: unknown): Date {
  if (value instanceof Date) return value;
  if (value && typeof value === 'object' && 'toDate' in value) {
    return (value as { toDate: () => Date }).toDate();
  }
  return new Date(value as string | number);
}

function mapLetter(doc: FirestoreLetter & { id: string }): Letter {
  return {
    id: doc.id,
    title: doc.title,
    body: doc.body,
    fromMemberId: doc.fromMemberId,
    fromMemberName: doc.fromMemberName,
    familyId: doc.familyId,
    status: doc.status,
    createdAt: toDate(doc.createdAt),
    updatedAt: toDate(doc.updatedAt),
  };
}

export const lettersRepository: ILettersRepository = {
  async getLetters(familyId: string): Promise<Letter[]> {
    const docs = await queryCollection<FirestoreLetter>(COLLECTION, [
      queryHelpers.where('familyId', '==', familyId),
    ] as QueryConstraint[]);
    return docs.map(mapLetter).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  async createLetter(input: CreateLetterInput): Promise<Letter> {
    const now = new Date();
    const data: FirestoreLetter = {
      title: input.title,
      body: input.body,
      fromMemberId: input.fromMemberId,
      fromMemberName: input.fromMemberName,
      familyId: input.familyId,
      status: 'unread',
      createdAt: now,
      updatedAt: now,
    };
    const id = await addDocument(COLLECTION, data);
    return { id, ...data };
  },

  async markAsRead(letterId: string): Promise<void> {
    await updateDocument(COLLECTION, letterId, { status: 'read', updatedAt: new Date() });
  },

  async deleteLetter(letterId: string): Promise<void> {
    await deleteDocument(COLLECTION, letterId);
  },
};
