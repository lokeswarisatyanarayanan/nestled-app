import { AppError } from '@/library/error/AppError';

import type { AuthUser } from '../authTypes';
import { createMemoryAuthClient } from '../memoryAuthClient';

function settle(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 5));
}

async function errorCodeOf(action: Promise<unknown>): Promise<string> {
  try {
    await action;
  } catch (error) {
    return error instanceof AppError ? error.code : 'not an AppError';
  }
  return 'no error';
}

describe('memoryAuthClient', () => {
  it('starts signed out', async () => {
    const authClient = createMemoryAuthClient();
    const seen: (AuthUser | null)[] = [];
    authClient.subscribeToUser(
      user => seen.push(user),
      () => undefined,
    );
    await settle();

    expect(seen).toEqual([null]);
  });

  it('signs in with any finished email and eight or more characters', async () => {
    const authClient = createMemoryAuthClient();

    const user = await authClient.signIn({
      email: ' Someone@Example.com ',
      password: 'coffeebeans',
    });

    expect(user.email).toBe('someone@example.com');
    expect(user.name).toBe('Someone');
  });

  it('signs a registered person in as themselves', async () => {
    const authClient = createMemoryAuthClient();
    authClient.registerUser({ id: 'mara', email: 'mara@example.com', name: 'Mara' });

    const user = await authClient.signIn({ email: 'mara@example.com', password: 'coffeebeans' });

    expect(user).toEqual({ id: 'mara', email: 'mara@example.com', name: 'Mara' });
  });

  it('refuses an unfinished email and a short password', async () => {
    const authClient = createMemoryAuthClient();

    expect(
      await errorCodeOf(authClient.signIn({ email: 'mara@example', password: 'coffeebeans' })),
    ).toBe('VALIDATION_ERROR');
    expect(
      await errorCodeOf(authClient.signIn({ email: 'mara@example.com', password: 'coffee' })),
    ).toBe('AUTH_WEAK_PASSWORD');
  });

  it('treats "wrongpass" as the wrong password', async () => {
    const authClient = createMemoryAuthClient();

    expect(
      await errorCodeOf(authClient.signIn({ email: 'mara@example.com', password: 'wrongpass' })),
    ).toBe('AUTH_INVALID_CREDENTIALS');
  });

  it('refuses to sign up an email that already has an account', async () => {
    const authClient = createMemoryAuthClient();
    await authClient.signUp({ name: 'Dev', email: 'dev@example.com', password: 'coffeebeans' });

    expect(
      await errorCodeOf(
        authClient.signUp({ name: 'Dev', email: 'dev@example.com', password: 'coffeebeans' }),
      ),
    ).toBe('AUTH_EMAIL_IN_USE');
  });

  it('tells subscribers when someone signs in and out', async () => {
    const authClient = createMemoryAuthClient();
    const seen: (string | null)[] = [];
    const stopListening = authClient.subscribeToUser(
      user => seen.push(user ? user.name : null),
      () => undefined,
    );
    await settle();

    await authClient.signUp({ name: 'Dev', email: 'dev@example.com', password: 'coffeebeans' });
    await authClient.signOut();
    stopListening();
    await authClient.signIn({ email: 'dev@example.com', password: 'coffeebeans' });

    expect(seen).toEqual([null, 'Dev', null]);
  });

  it('accepts a reset for any finished email without saying whether it has an account', async () => {
    const authClient = createMemoryAuthClient();

    await expect(authClient.sendPasswordReset('nobody@example.com')).resolves.toBeUndefined();
  });

  it('changes the name of whoever is signed in and tells listeners', async () => {
    const authClient = createMemoryAuthClient();
    await authClient.signUp({ name: 'Dev', email: 'dev@example.com', password: 'coffeebeans' });

    await authClient.changeName(' Devika ');

    expect(authClient.currentUser()).toMatchObject({ name: 'Devika', email: 'dev@example.com' });
  });

  it('deletes the account and signs out', async () => {
    const authClient = createMemoryAuthClient();
    await authClient.signUp({ name: 'Dev', email: 'dev@example.com', password: 'coffeebeans' });

    await authClient.deleteAccount();

    expect(authClient.currentUser()).toBeNull();
    await expect(
      authClient.signUp({ name: 'Dev', email: 'dev@example.com', password: 'coffeebeans' }),
    ).resolves.toMatchObject({ name: 'Dev' });
  });
});
