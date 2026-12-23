import type { AuthCredentials, AuthResult, User, IAuthRepository } from '../../domain';

export const authRepository: IAuthRepository = {
  async login(credentials: AuthCredentials): Promise<AuthResult> {
    await new Promise(resolve => setTimeout(resolve, 1200));

    const user: User = {
      id: '1',
      email: credentials.email,
      displayName: credentials.email.split('@')[0],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return {
      user,
      token: 'mock-jwt-token',
    };
  },

  async forgotPassword(email: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1000));
  },

  async logout(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
  },
};
