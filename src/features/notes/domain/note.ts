export interface Note {
  id: string;
  authorId: string;
  text: string;
  createdAt: Date;
}

export const NOTE_MAXIMUM_LENGTH = 40;
export const NOTES_SHOWN = 20;

export function newestFirst(notes: Note[]): Note[] {
  return [...notes].sort(
    (first, second) =>
      second.createdAt.getTime() - first.createdAt.getTime() || second.id.localeCompare(first.id),
  );
}

export function notesToShow(notes: Note[]): Note[] {
  return newestFirst(notes).slice(0, NOTES_SHOWN);
}

export function canChangeNote(note: Note, userId: string): boolean {
  return note.authorId === userId;
}

export function lettersLeft(text: string): number {
  return Math.max(0, NOTE_MAXIMUM_LENGTH - text.length);
}

export function lettersLeftLine(text: string): string {
  const count = lettersLeft(text);
  return count === 1 ? '1 letter left on the label' : `${count} letters left on the label`;
}

export function tidyNoteText(text: string): string {
  return text.trim().slice(0, NOTE_MAXIMUM_LENGTH);
}
