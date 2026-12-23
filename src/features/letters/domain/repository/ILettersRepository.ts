import type { Letter } from '../entities';

export interface CreateLetterInput {
  title: string;
  body: string;
  fromMemberId: string;
  fromMemberName: string;
  familyId: string;
}

export interface ILettersRepository {
  getLetters(familyId: string): Promise<Letter[]>;
  createLetter(input: CreateLetterInput): Promise<Letter>;
  markAsRead(letterId: string): Promise<void>;
  deleteLetter(letterId: string): Promise<void>;
}
