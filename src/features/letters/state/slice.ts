import type { CreateSlice } from '@src/library/state';
import type { AppState } from '@src/state/createSlices';

import { lettersRepository } from '../data';
import type { CreateLetterInput, Letter } from '../domain';

export interface LettersSlice {
  letters: Letter[];
  isLoading: boolean;
  error: string | null;

  fetchLetters: () => Promise<void>;
  createLetter: (input: Omit<CreateLetterInput, 'familyId'>) => Promise<void>;
  markAsRead: (letterId: string) => Promise<void>;
  deleteLetter: (letterId: string) => Promise<void>;
  clearError: () => void;
}

export const createLettersSlice: CreateSlice<LettersSlice, AppState> = set => ({
  letters: [],
  isLoading: false,
  error: null,

  fetchLetters: async () => {
    set(state => {
      state.letters.isLoading = true;
      state.letters.error = null;
    });
    try {
      // TODO: replace 'default-family' with real familyId from auth state
      const letters = await lettersRepository.getLetters('default-family');
      set(state => {
        state.letters.letters = letters;
        state.letters.isLoading = false;
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load letters';
      set(state => {
        state.letters.error = message;
        state.letters.isLoading = false;
      });
    }
  },

  createLetter: async input => {
    try {
      // TODO: replace 'default-family' with real familyId from auth state
      const letter = await lettersRepository.createLetter({
        ...input,
        familyId: 'default-family',
      });
      set(state => {
        state.letters.letters.unshift(letter);
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create letter';
      set(state => {
        state.letters.error = message;
      });
    }
  },

  markAsRead: async letterId => {
    set(state => {
      const letter = state.letters.letters.find(l => l.id === letterId);
      if (letter) letter.status = 'read';
    });
    try {
      await lettersRepository.markAsRead(letterId);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to mark as read';
      set(state => {
        state.letters.error = message;
      });
    }
  },

  deleteLetter: async letterId => {
    set(state => {
      state.letters.letters = state.letters.letters.filter(l => l.id !== letterId);
    });
    try {
      await lettersRepository.deleteLetter(letterId);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete letter';
      set(state => {
        state.letters.error = message;
      });
    }
  },

  clearError: () => {
    set(state => {
      state.letters.error = null;
    });
  },
});
