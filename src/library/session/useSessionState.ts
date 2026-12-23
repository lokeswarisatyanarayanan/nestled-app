import { useContext } from 'react';

import { SessionContext, type SessionState } from './SessionProvider';

export function useSessionState(): SessionState {
  return useContext(SessionContext);
}
