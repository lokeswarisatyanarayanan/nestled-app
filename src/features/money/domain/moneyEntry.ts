export interface MoneyEntry {
  id: string;
  familyId: string;
  title: string;
  amountPaise: number;
  paidById: string;
  owedPaise: number;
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
  activityText: string;
  activityDetail: string;
}
