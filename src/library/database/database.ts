import type { Database } from './databaseTypes';
import { firestoreDatabase } from './firestoreDatabase';

export const database: Database = firestoreDatabase;
