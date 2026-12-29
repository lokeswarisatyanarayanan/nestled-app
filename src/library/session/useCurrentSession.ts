import { useContext } from 'react';

import { AppError } from '@/library/error/AppError';

import { SessionContext, type CurrentSession } from './SessionProvider';

export function useCurrentSession(): CurrentSession {
  const { session } = useContext(SessionContext);

  if (!session) {
    throw new AppError({
      code: 'AUTH_EXPIRED_SESSION',
      message: 'This screen needs someone signed in to a house',
    });
  }

  return session;
}
