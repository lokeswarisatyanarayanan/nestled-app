import { addActivityToBatch } from '@/library/activity/activityWrites';
import { database } from '@/library/database/database';
import type { StopListening, StoredDocument } from '@/library/database/databaseTypes';

import { boardNoteId, tidyNoteText, type Note } from '../domain/note';

const NOTES_COLLECTION = 'notes';

interface StoredNote {
  familyId: string;
  authorId: string;
  text: string;
  createdAt: Date | null;
}

function toNote(document: StoredDocument<StoredNote>): Note {
  return {
    id: document.id,
    authorId: document.authorId,
    text: document.text,
    createdAt: document.createdAt ?? new Date(),
  };
}

export interface NewNote {
  familyId: string;
  authorId: string;
  text: string;
}

export const notesRepository = {
  subscribeToBoardNote(
    familyId: string,
    onData: (note: Note | null) => void,
    onError: (error: Error) => void,
  ): StopListening {
    return database.subscribeToDocument<StoredNote>(
      NOTES_COLLECTION,
      boardNoteId(familyId),
      document => onData(document ? toNote(document) : null),
      onError,
    );
  },

  postNote({ familyId, authorId, text }: NewNote): Promise<void> {
    const tidyText = tidyNoteText(text);

    return database.runBatch(batch => {
      batch.set(NOTES_COLLECTION, boardNoteId(familyId), {
        familyId,
        authorId,
        text: tidyText,
        createdAt: database.serverTime,
      });
      addActivityToBatch(batch, {
        familyId,
        kind: 'note',
        actorId: authorId,
        text: 'posted a note',
        detail: `“${tidyText}”`,
      });
    });
  },

  editNote(familyId: string, text: string): Promise<void> {
    return database.updateDocument(NOTES_COLLECTION, boardNoteId(familyId), {
      text: tidyNoteText(text),
    });
  },

  takeDownNote(familyId: string): Promise<void> {
    return database.deleteDocument(NOTES_COLLECTION, boardNoteId(familyId));
  },

  putNoteBack(familyId: string, note: Note): Promise<void> {
    return database.setDocument(NOTES_COLLECTION, boardNoteId(familyId), {
      familyId,
      authorId: note.authorId,
      text: note.text,
      createdAt: note.createdAt,
    });
  },
};
