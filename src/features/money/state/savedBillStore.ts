import { create } from 'zustand';

interface SavedBillState {
  entryId: string | null;
  timesSaved: number;
}

export const useSavedBillStore = create<SavedBillState>(() => ({ entryId: null, timesSaved: 0 }));

export function markBillSaved(entryId: string): void {
  useSavedBillStore.setState(state => ({ entryId, timesSaved: state.timesSaved + 1 }));
}
