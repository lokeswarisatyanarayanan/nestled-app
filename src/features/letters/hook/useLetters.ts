import { useCallback, useMemo } from 'react';

import { useCurrentSession } from '@/library/session';

import type { CreateLetterInput, Letter } from '../domain';
import { countUnread } from '../domain';
import {
  useCreateLetterMutation,
  useDeleteLetterMutation,
  useLettersQuery,
  useMarkLetterAsReadMutation,
} from '../query';

const NO_LETTERS: Letter[] = [];

export interface UseLettersReturn {
  letters: Letter[];
  unreadCount: number;
  isLoading: boolean;
  errorMessage: string | null;

  createLetter: (input: Omit<CreateLetterInput, 'familyId'>) => void;
  markAsRead: (letterId: string) => void;
  deleteLetter: (letterId: string) => void;
  retry: () => void;
}

export function useLetters(): UseLettersReturn {
  const { familyId } = useCurrentSession();

  const lettersQuery = useLettersQuery(familyId);
  const { mutate: sendLetter } = useCreateLetterMutation();
  const { mutate: markLetterAsRead } = useMarkLetterAsReadMutation();
  const { mutate: removeLetter } = useDeleteLetterMutation();

  const letters = lettersQuery.data ?? NO_LETTERS;
  const unreadCount = useMemo(() => countUnread(letters), [letters]);

  const createLetter = useCallback(
    (input: Omit<CreateLetterInput, 'familyId'>) => sendLetter({ ...input, familyId }),
    [familyId, sendLetter],
  );

  const markAsRead = useCallback(
    (letterId: string) => markLetterAsRead(letterId),
    [markLetterAsRead],
  );

  const deleteLetter = useCallback((letterId: string) => removeLetter(letterId), [removeLetter]);

  const { refetch } = lettersQuery;
  const retry = useCallback(() => {
    refetch();
  }, [refetch]);

  return {
    letters,
    unreadCount,
    isLoading: lettersQuery.isPending,
    errorMessage: lettersQuery.error ? lettersQuery.error.message : null,
    createLetter,
    markAsRead,
    deleteLetter,
    retry,
  };
}
