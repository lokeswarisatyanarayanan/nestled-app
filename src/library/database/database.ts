import { dataSource } from '@/library/dataSource';

import type { Database } from './databaseTypes';
import { firestoreDatabase } from './firestoreDatabase';
import { memoryDatabase } from './memoryDatabase';

export const database: Database = dataSource === 'firebase' ? firestoreDatabase : memoryDatabase;
