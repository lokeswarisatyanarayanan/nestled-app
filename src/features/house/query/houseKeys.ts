export const houseKeys = {
  membership: (userId: string) => ['house', 'membership', userId] as const,
};
