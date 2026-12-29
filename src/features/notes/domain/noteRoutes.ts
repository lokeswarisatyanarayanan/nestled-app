import type { Href } from 'expo-router';

export const NOTE_ROUTES = {
  write: '/write-note' as Href,
  edit: (noteId: string) => `/edit-note?noteId=${encodeURIComponent(noteId)}` as Href,
  notes: '/(tabs)/notes' as Href,
};
