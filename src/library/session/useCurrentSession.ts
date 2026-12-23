export interface CurrentSession {
  userId: string;
  familyId: string;
}

const PLACEHOLDER_SESSION: CurrentSession = {
  userId: 'user-1',
  familyId: 'default-family',
};

export function useCurrentSession(): CurrentSession {
  return PLACEHOLDER_SESSION;
}
