import { addActivityToBatch } from '@/library/activity/activityWrites';
import { createDocumentId } from '@/library/database/createDocumentId';
import { database } from '@/library/database/database';
import type { StopListening, StoredDocument } from '@/library/database/databaseTypes';

import { notesToShow, tidyNoteText, type Note } from '../domain/note';

export const NOTES_COLLECTION = 'notes';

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
  subscribeToNotes(
    familyId: string,
    onData: (notes: Note[]) => void,
    onError: (error: Error) => void,
  ): StopListening {
    return database.subscribeToQuery<StoredNote>(
      NOTES_COLLECTION,
      [{ field: 'familyId', equals: familyId }],
      documents => onData(notesToShow(documents.map(toNote))),
      onError,
    );
  },

  postNote({ familyId, authorId, text }: NewNote): Promise<void> {
    const tidyText = tidyNoteText(text);

    return database.runBatch(batch => {
      batch.set(NOTES_COLLECTION, createDocumentId(), {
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

  editNote(noteId: string, text: string): Promise<void> {
    return database.updateDocument(NOTES_COLLECTION, noteId, { text: tidyNoteText(text) });
  },

  deleteNote(noteId: string): Promise<void> {
    return database.deleteDocument(NOTES_COLLECTION, noteId);
  },

  putNoteBack(familyId: string, note: Note): Promise<void> {
    return database.setDocument(NOTES_COLLECTION, note.id, {
      familyId,
      authorId: note.authorId,
      text: note.text,
      createdAt: note.createdAt,
    });
  },
};
