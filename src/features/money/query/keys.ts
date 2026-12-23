export const moneyKeys = {
  entries: (familyId: string) => ['money', familyId, 'entries'] as const,
  settlement: (familyId: string, month: string) =>
    ['money', familyId, 'settlement', month] as const,
  plan: (familyId: string) => ['money', familyId, 'plan'] as const,
};
