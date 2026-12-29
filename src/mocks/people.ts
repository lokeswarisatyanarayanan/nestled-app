import type { AuthUser } from '@/library/auth/authTypes';

export const MARA: AuthUser = { id: 'mara', email: 'mara@example.com', name: 'Mara' };

export const DEV: AuthUser = { id: 'dev', email: 'dev@example.com', name: 'Dev' };

export const MARA_FULL_NAME = 'Mara Ferris';

export const MOCK_PEOPLE: AuthUser[] = [MARA, DEV];
