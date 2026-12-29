import { AppError } from '@/library/error/AppError';

import type { AuthClient, AuthUser, SignInInput, SignUpInput } from './authTypes';
import { isFinishedEmail, isLongEnoughPassword, normaliseEmail } from './credentialRules';

const WRONG_PASSWORD = 'wrongpass';

export interface MemoryAuthClient extends AuthClient {
  registerUser(user: AuthUser): void;
  signInAs(user: AuthUser | null): void;
  setResponseDelay(milliseconds: number): void;
}

function nameFromEmail(email: string): string {
  const localPart = email.split('@')[0];
  return localPart.charAt(0).toUpperCase() + localPart.slice(1);
}

function assertUsableCredentials(email: string, password: string): void {
  if (!isFinishedEmail(email)) {
    throw new AppError({ code: 'VALIDATION_ERROR', message: 'That email is not finished' });
  }
  if (!isLongEnoughPassword(password)) {
    throw new AppError({ code: 'AUTH_WEAK_PASSWORD', message: 'That password is too short' });
  }
}

export function createMemoryAuthClient(): MemoryAuthClient {
  const usersByEmail = new Map<string, AuthUser>();
  const listeners = new Set<(user: AuthUser | null) => void>();
  let currentUser: AuthUser | null = null;
  let responseDelay = 0;

  function setCurrentUser(user: AuthUser | null): void {
    currentUser = user;
    [...listeners].forEach(listener => listener(user ? { ...user } : null));
  }

  function respond(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, responseDelay));
  }

  return {
    async signUp({ name, email, password }: SignUpInput) {
      await respond();
      assertUsableCredentials(email, password);

      const normalisedEmail = normaliseEmail(email);
      if (usersByEmail.has(normalisedEmail)) {
        throw new AppError({ code: 'AUTH_EMAIL_IN_USE', message: 'That email has an account' });
      }

      const user: AuthUser = {
        id: `user-${normalisedEmail}`,
        email: normalisedEmail,
        name: name.trim(),
      };
      usersByEmail.set(normalisedEmail, user);
      setCurrentUser(user);
      return { ...user };
    },

    async signIn({ email, password }: SignInInput) {
      await respond();
      assertUsableCredentials(email, password);

      if (password === WRONG_PASSWORD) {
        throw new AppError({
          code: 'AUTH_INVALID_CREDENTIALS',
          message: 'That email and password do not match',
        });
      }

      const normalisedEmail = normaliseEmail(email);
      const user = usersByEmail.get(normalisedEmail) ?? {
        id: `user-${normalisedEmail}`,
        email: normalisedEmail,
        name: nameFromEmail(normalisedEmail),
      };
      usersByEmail.set(normalisedEmail, user);
      setCurrentUser(user);
      return { ...user };
    },

    async sendPasswordReset(email: string) {
      await respond();
      if (!isFinishedEmail(email)) {
        throw new AppError({ code: 'VALIDATION_ERROR', message: 'That email is not finished' });
      }
    },

    async signOut() {
      await respond();
      setCurrentUser(null);
    },

    currentUser() {
      return currentUser ? { ...currentUser } : null;
    },

    async changeName(name: string) {
      await respond();
      if (!currentUser) return;
      const renamed = { ...currentUser, name: name.trim() };
      usersByEmail.set(renamed.email, renamed);
      setCurrentUser(renamed);
    },

    async deleteAccount() {
      await respond();
      if (!currentUser) return;
      usersByEmail.delete(currentUser.email);
      setCurrentUser(null);
    },

    subscribeToUser(onUser) {
      let isListening = true;
      const listener = (user: AuthUser | null) => {
        if (isListening) onUser(user);
      };
      listeners.add(listener);
      const timer = setTimeout(() => listener(currentUser ? { ...currentUser } : null), 0);

      return () => {
        isListening = false;
        clearTimeout(timer);
        listeners.delete(listener);
      };
    },

    registerUser(user: AuthUser) {
      usersByEmail.set(normaliseEmail(user.email), { ...user, email: normaliseEmail(user.email) });
    },

    signInAs(user: AuthUser | null) {
      if (user) usersByEmail.set(normaliseEmail(user.email), user);
      setCurrentUser(user);
    },

    setResponseDelay(milliseconds: number) {
      responseDelay = milliseconds;
    },
  };
}

export const memoryAuthClient = createMemoryAuthClient();
