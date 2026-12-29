import type { AuthClient } from './authTypes';
import { firebaseAuthClient } from './firebaseAuthClient';

export const authClient: AuthClient = firebaseAuthClient;
