import { create } from 'zustand';

import type { BoughtAt, ReceiptThing } from '../domain/receipt';

interface ReceiptBeingChecked {
  boughtAt: BoughtAt;
  deliveryFeePaise: number;
  things: ReceiptThing[];
}

const NOTHING_READ: ReceiptBeingChecked = { boughtAt: 'shop', deliveryFeePaise: 0, things: [] };

export const useReceiptStore = create<ReceiptBeingChecked>(() => NOTHING_READ);

export function startCheckingReceipt(receipt: ReceiptBeingChecked): void {
  useReceiptStore.setState(receipt, true);
}

export function changeReceipt(change: Partial<ReceiptBeingChecked>): void {
  useReceiptStore.setState(change);
}
