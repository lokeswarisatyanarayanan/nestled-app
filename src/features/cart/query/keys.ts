export const cartKeys = {
  all: (familyId: string) => ['cart', familyId] as const,
  items: (familyId: string) => ['cart', familyId, 'items'] as const,
  members: (familyId: string) => ['cart', familyId, 'members'] as const,
  suggestedItems: (familyId: string) => ['cart', familyId, 'suggestedItems'] as const,
};
