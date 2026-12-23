import type { AuthCredentials, AuthResult } from '../entities';

export interface IAuthRepository {
  login(credentials: AuthCredentials): Promise<AuthResult>;
  forgotPassword(email: string): Promise<void>;
  logout(): Promise<void>;
}
