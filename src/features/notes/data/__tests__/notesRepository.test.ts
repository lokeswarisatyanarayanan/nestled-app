import type { Note } from '../../domain/note';
import { notesRepository } from '../notesRepository';

jest.mock('@/library/database/database', () => ({
  database: jest.requireActual('@/library/database/memoryDatabase').createMemoryDatabase(),
}));

function latestNotes(familyId: string): Promise<Note[]> {
  return new Promise((resolve, reject) => {
    const stop = notesRepository.subscribeToNotes(
      familyId,
      notes => {
        resolve(notes);
        queueMicrotask(() => stop());
      },
      reject,
    );
  });
}

describe('notes repository', () => {
  it('keeps every note as its own document for its house', async () => {
    await notesRepository.postNote({ familyId: 'ours', authorId: 'mara', text: 'Bin night.' });
    await notesRepository.postNote({ familyId: 'ours', authorId: 'dev', text: 'Plumber at ten.' });
    await notesRepository.postNote({ familyId: 'theirs', authorId: 'sam', text: 'Not ours.' });

    const notes = await latestNotes('ours');

    expect(notes.map(note => note.text).sort()).toEqual(['Bin night.', 'Plumber at ten.']);
    expect(new Set(notes.map(note => note.id)).size).toBe(2);
  });

  it('cuts a posted note at 40 letters', async () => {
    await notesRepository.postNote({ familyId: 'long', authorId: 'mara', text: 'x'.repeat(70) });

    expect((await latestNotes('long'))[0]?.text).toHaveLength(40);
  });

  it('edits a note in place', async () => {
    await notesRepository.postNote({ familyId: 'edit', authorId: 'mara', text: 'Bin nite.' });
    const [note] = await latestNotes('edit');

    await notesRepository.editNote(note!.id, 'Bin night.');

    expect(await latestNotes('edit')).toEqual([{ ...note, text: 'Bin night.' }]);
  });

  it('deletes a note and puts the same note back on undo', async () => {
    await notesRepository.postNote({ familyId: 'undo', authorId: 'mara', text: 'Back soon.' });
    const [note] = await latestNotes('undo');

    await notesRepository.deleteNote(note!.id);
    expect(await latestNotes('undo')).toEqual([]);

    await notesRepository.putNoteBack('undo', note!);
    expect(await latestNotes('undo')).toEqual([note]);
  });
});
