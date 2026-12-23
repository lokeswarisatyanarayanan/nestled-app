export const lettersKeys = {
  all: (familyId: string) => ['letters', familyId] as const,
  list: (familyId: string) => ['letters', familyId, 'list'] as const,
};
