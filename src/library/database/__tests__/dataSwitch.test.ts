import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

import { authClient } from '@/library/auth/authClient';
import { memoryAuthClient } from '@/library/auth/memoryAuthClient';
import { database } from '@/library/database/database';
import { memoryDatabase } from '@/library/database/memoryDatabase';

const PROJECT_ROOT = join(__dirname, '..', '..', '..', '..');
const LIBRARY = join(PROJECT_ROOT, 'src', 'library');
const TEST_ONLY_FILES = ['memoryDatabase.ts', 'memoryAuthClient.ts'];
const TEST_ONLY_IMPORT = /from '(@\/mocks\/[^']*|[^']*\/memoryDatabase|[^']*\/memoryAuthClient)'/;

function appFilesIn(folder: string): string[] {
  return readdirSync(folder).flatMap(name => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) {
      return name === '__tests__' || name === 'mocks' ? [] : appFilesIn(path);
    }
    const isSource = /\.tsx?$/.test(name) && !TEST_ONLY_FILES.includes(name);
    return isSource ? [path] : [];
  });
}

describe('the data switch', () => {
  it('gives Jest the memory database and the memory sign in', () => {
    expect(database).toBe(memoryDatabase);
    expect(authClient).toBe(memoryAuthClient);
  });

  it('gives the app Firebase', () => {
    const databaseDoor = readFileSync(join(LIBRARY, 'database', 'database.ts'), 'utf8');
    const authDoor = readFileSync(join(LIBRARY, 'auth', 'authClient.ts'), 'utf8');

    expect(databaseDoor).toContain('database: Database = firestoreDatabase');
    expect(authDoor).toContain('authClient: AuthClient = firebaseAuthClient');
  });

  it('keeps sample data and the memory versions out of the app', () => {
    const offenders = [join(PROJECT_ROOT, 'app'), join(PROJECT_ROOT, 'src')]
      .flatMap(appFilesIn)
      .filter(path => TEST_ONLY_IMPORT.test(readFileSync(path, 'utf8')));

    expect(offenders).toEqual([]);
  });
});
