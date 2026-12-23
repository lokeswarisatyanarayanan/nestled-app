export const inventoryKeys = {
  all: (familyId: string) => ['inventory', familyId] as const,
  items: (familyId: string) => ['inventory', familyId, 'items'] as const,
};
