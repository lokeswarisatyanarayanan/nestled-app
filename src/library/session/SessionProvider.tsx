import React, { createContext } from 'react';

export interface CurrentSession {
  userId: string;
  familyId: string;
}

export type SessionStatus = 'loading' | 'signedOut' | 'withoutHouse' | 'ready';

export interface SessionState {
  status: SessionStatus;
  session: CurrentSession | null;
}

export const SessionContext = createContext<SessionState>({ status: 'loading', session: null });

interface SessionProviderProps {
  value: SessionState;
  children: React.ReactNode;
}

export function SessionProvider({ value, children }: SessionProviderProps) {
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
