export interface MoneyEntry {
  id: string;
  familyId: string;
  title: string;
  amountPaise: number;
  paidById: string;
  owedPaise: number;
  part: string | null;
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
  activityText: string;
  activityDetail: string;
}
