import {
  addDocument,
  deleteDocument,
  queryHelpers,
  subscribeToQuery,
  toDate,
  updateDocument,
} from '@/library/firebase/firestore';

import type { Letter, ILettersRepository, CreateLetterInput } from '../../domain';
import { sortNewestFirst } from '../../domain';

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
  subscribeToLetters(familyId, onData, onError) {
    return subscribeToQuery<FirestoreLetter>(
      COLLECTION,
      [queryHelpers.where('familyId', '==', familyId)],
      documents => onData(sortNewestFirst(documents.map(mapLetter))),
      onError,
    );
  },

  async createLetter(input: CreateLetterInput): Promise<void> {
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
    await addDocument(COLLECTION, { ...data });
  },

  async markAsRead(letterId: string): Promise<void> {
    await updateDocument(COLLECTION, letterId, { status: 'read', updatedAt: new Date() });
  },

  async deleteLetter(letterId: string): Promise<void> {
    await deleteDocument(COLLECTION, letterId);
  },
};
