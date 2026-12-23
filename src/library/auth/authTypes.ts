export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export interface SignUpInput {
  name: string;
  email: string;
  password: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export type StopListening = () => void;

export interface AuthClient {
  signUp(input: SignUpInput): Promise<AuthUser>;
  signIn(input: SignInInput): Promise<AuthUser>;
  sendPasswordReset(email: string): Promise<void>;
  signOut(): Promise<void>;
  subscribeToUser(
    onUser: (user: AuthUser | null) => void,
    onError: (error: Error) => void,
  ): StopListening;
}
