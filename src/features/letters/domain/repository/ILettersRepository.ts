import type { Letter } from '../entities';

export interface CreateLetterInput {
  title: string;
  body: string;
  fromMemberId: string;
  fromMemberName: string;
  familyId: string;
}

export type StopListening = () => void;

export type OnData<T> = (data: T) => void;

export type OnError = (error: Error) => void;

export interface ILettersRepository {
  subscribeToLetters(familyId: string, onData: OnData<Letter[]>, onError: OnError): StopListening;
  createLetter(input: CreateLetterInput): Promise<void>;
  markAsRead(letterId: string): Promise<void>;
  deleteLetter(letterId: string): Promise<void>;
}
