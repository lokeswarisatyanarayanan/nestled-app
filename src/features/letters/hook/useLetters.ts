import { useCallback, useEffect, useMemo } from 'react';

import { useAppStore } from '@src/state';

import type { CreateLetterInput, Letter } from '../domain';

export interface UseLettersReturn {
  letters: Letter[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;

  fetchLetters: () => Promise<void>;
  createLetter: (input: Omit<CreateLetterInput, 'familyId'>) => Promise<void>;
  markAsRead: (letterId: string) => Promise<void>;
  deleteLetter: (letterId: string) => Promise<void>;
  clearError: () => void;
}

export function useLetters(): UseLettersReturn {
  const letters = useAppStore(state => state.letters.letters);
  const isLoading = useAppStore(state => state.letters.isLoading);
  const error = useAppStore(state => state.letters.error);

  const fetchLettersAction = useAppStore(state => state.letters.fetchLetters);
  const createLetterAction = useAppStore(state => state.letters.createLetter);
  const markAsReadAction = useAppStore(state => state.letters.markAsRead);
  const deleteLetterAction = useAppStore(state => state.letters.deleteLetter);
  const clearErrorAction = useAppStore(state => state.letters.clearError);

  useEffect(() => {
    fetchLettersAction();
  }, [fetchLettersAction]);

  const unreadCount = useMemo(
    () => letters.filter(l => l.status === 'unread').length,
    [letters],
  );

  const createLetter = useCallback(
    (input: Omit<CreateLetterInput, 'familyId'>) => createLetterAction(input),
    [createLetterAction],
  );

  return {
    letters,
    unreadCount,
    isLoading,
    error,
    fetchLetters: fetchLettersAction,
    createLetter,
    markAsRead: markAsReadAction,
    deleteLetter: deleteLetterAction,
    clearError: clearErrorAction,
  };
}
