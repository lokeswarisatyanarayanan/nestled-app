export const houseKeys = {
  membership: (userId: string) => ['house', 'membership', userId] as const,
  house: (familyId: string) => ['house', familyId, 'house'] as const,
  members: (familyId: string) => ['house', familyId, 'members'] as const,
  signedInPerson: ['house', 'signedInPerson'] as const,
  invitation: (code: string, userId: string) => ['house', 'invitation', code, userId] as const,
};
