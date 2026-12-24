import { create } from 'zustand';

import { EMPTY_BILL_DRAFT, type BillDraft } from '../domain/billDraft';

export const useBillDraftStore = create<BillDraft>(() => EMPTY_BILL_DRAFT);

export function startBillDraft(start: Partial<BillDraft> = {}): void {
  useBillDraftStore.setState({ ...EMPTY_BILL_DRAFT, ...start }, true);
}

export function changeBillDraft(change: Partial<BillDraft>): void {
  useBillDraftStore.setState(change);
}
