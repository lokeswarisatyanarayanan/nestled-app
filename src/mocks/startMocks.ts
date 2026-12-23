import { dataSource } from '@/library/dataSource';

import { seedMemoryDatabase } from './seedMemoryDatabase';

let hasStarted = false;

export function startMocks(): void {
  if (dataSource !== 'mock' || hasStarted) return;
  hasStarted = true;
  seedMemoryDatabase();
}
