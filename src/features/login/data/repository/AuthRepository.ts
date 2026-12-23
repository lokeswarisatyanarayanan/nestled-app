import { authClient } from '@/library/auth/authClient';

import type { AuthCredentials, AuthResult, IAuthRepository } from '../../domain';

export const authRepository: IAuthRepository = {
  async login(credentials: AuthCredentials): Promise<AuthResult> {
    const signedInUser = await authClient.signIn(credentials);
    const now = new Date();

    return {
      user: {
        id: signedInUser.id,
        email: signedInUser.email,
        displayName: signedInUser.name,
        createdAt: now,
        updatedAt: now,
      },
      token: '',
    };
  },

  forgotPassword(email: string): Promise<void> {
    return authClient.sendPasswordReset(email);
  },

  logout(): Promise<void> {
    return authClient.signOut();
  },
};
