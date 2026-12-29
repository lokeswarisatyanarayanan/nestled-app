import React, { createContext } from 'react';

export interface SessionPerson {
  userId: string;
  name: string;
  initial: string;
  faceTone: 'blush' | 'ink';
}

export interface CurrentSession {
  userId: string;
  familyId: string;
  houseName: string;
  me: SessionPerson;
  other: SessionPerson | null;
}

export type SessionStatus = 'loading' | 'signedOut' | 'withoutHouse' | 'couldNotOpen' | 'ready';

export interface SessionState {
  status: SessionStatus;
  session: CurrentSession | null;
  tryAgain?: () => void;
}

export const SessionContext = createContext<SessionState>({ status: 'loading', session: null });

interface SessionProviderProps {
  value: SessionState;
  children: React.ReactNode;
}

export function SessionProvider({ value, children }: SessionProviderProps) {
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
