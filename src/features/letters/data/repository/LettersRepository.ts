import { createDocumentId } from '@/library/database/createDocumentId';
import { database } from '@/library/database/database';
import type { DocumentData } from '@/library/database/databaseTypes';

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
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export const lettersRepository: ILettersRepository = {
  subscribeToLetters(familyId, onData, onError) {
    return database.subscribeToQuery<FirestoreLetter>(
      COLLECTION,
      [{ field: 'familyId', equals: familyId }],
      documents => onData(sortNewestFirst(documents.map(mapLetter))),
      onError,
    );
  },

  async createLetter(input: CreateLetterInput): Promise<void> {
    const now = database.serverTime;
    const data: DocumentData = {
      title: input.title,
      body: input.body,
      fromMemberId: input.fromMemberId,
      fromMemberName: input.fromMemberName,
      familyId: input.familyId,
      status: 'unread',
      createdAt: now,
      updatedAt: now,
    };
    await database.setDocument(COLLECTION, createDocumentId(), { ...data });
  },

  async markAsRead(letterId: string): Promise<void> {
    await database.updateDocument(COLLECTION, letterId, {
      status: 'read',
      updatedAt: database.serverTime,
    });
  },

  async deleteLetter(letterId: string): Promise<void> {
    await database.deleteDocument(COLLECTION, letterId);
  },
};
