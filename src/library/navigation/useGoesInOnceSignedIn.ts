import { useEffect, useRef } from 'react';

import { useRouter, type Href } from 'expo-router';

import type { SessionStatus } from '@/library/session/SessionProvider';
import { useSessionState } from '@/library/session/useSessionState';

import { startOverAt } from './startOverAt';

const START_ROUTE = '/' as Href;

export function hasJustSignedIn(wasSignedOut: boolean, status: SessionStatus): boolean {
  return wasSignedOut && status !== 'signedOut';
}

export function useGoesInOnceSignedIn(): void {
  const router = useRouter();
  const { status } = useSessionState();
  const wasSignedOut = useRef(false);

  useEffect(() => {
    if (status === 'signedOut') {
      wasSignedOut.current = true;
      return;
    }
    if (!hasJustSignedIn(wasSignedOut.current, status)) return;
    wasSignedOut.current = false;
    startOverAt(router, START_ROUTE);
  }, [router, status]);
}
