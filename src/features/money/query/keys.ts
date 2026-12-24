export const moneyKeys = {
  entries: (familyId: string) => ['money', familyId, 'entries'] as const,
  settlements: (familyId: string) => ['money', familyId, 'settlements'] as const,
  plan: (familyId: string) => ['money', familyId, 'plan'] as const,
};
