import { dataSource } from '@/library/dataSource';

import type { AuthClient } from './authTypes';
import { firebaseAuthClient } from './firebaseAuthClient';
import { memoryAuthClient } from './memoryAuthClient';

export const authClient: AuthClient =
  dataSource === 'firebase' ? firebaseAuthClient : memoryAuthClient;
