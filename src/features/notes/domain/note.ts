export interface Note {
  id: string;
  authorId: string;
  text: string;
  createdAt: Date;
}

export const NOTE_MAXIMUM_LENGTH = 60;

export function boardNoteId(familyId: string): string {
  return `${familyId}_board`;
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
