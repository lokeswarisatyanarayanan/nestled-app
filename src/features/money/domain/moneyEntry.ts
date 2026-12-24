export type BoughtAt = 'online' | 'shop';

export interface MoneyEntry {
  id: string;
  familyId: string;
  title: string;
  amountPaise: number;
  paidById: string;
  owedPaise: number;
  part: string | null;
  boughtAt: BoughtAt | null;
  deliveryFeePaise: number;
  spentAt: Date;
  question: string | null;
  isUndone: boolean;
}

export interface NewMoneyEntry {
  entryId: string;
  familyId: string;
  title: string;
  amountPaise: number;
  paidById: string;
  owedPaise: number;
  part: string | null;
  boughtAt?: BoughtAt | null;
  deliveryFeePaise?: number;
  activityText: string;
  activityDetail: string;
}
