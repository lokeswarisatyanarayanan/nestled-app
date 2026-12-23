export type SettlementStatus = 'asked' | 'agreed';

export interface Settlement {
  id: string;
  familyId: string;
  month: string;
  amountPaise: number;
  askedById: string;
  status: SettlementStatus;
  askedAt: Date;
}

export interface NewSettlement {
  familyId: string;
  month: string;
  amountPaise: number;
  askedById: string;
}

export function settlementIdFor(familyId: string, month: string): string {
  return `${familyId}_${month}`;
}
