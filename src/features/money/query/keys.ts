export const moneyKeys = {
  entries: (familyId: string) => ['money', familyId, 'entries'] as const,
  settlement: (familyId: string, month: string) =>
    ['money', familyId, 'settlement', month] as const,
  budget: (familyId: string) => ['money', familyId, 'budget'] as const,
};
