jest.mock('@/library/database/database', () => ({
  database: jest.requireActual('@/library/database/memoryDatabase').memoryDatabase,
}));

jest.mock('@/library/auth/authClient', () => ({
  authClient: jest.requireActual('@/library/auth/memoryAuthClient').memoryAuthClient,
}));

jest.mock('react-native-keyboard-controller', () =>
  jest.requireActual('react-native-keyboard-controller/jest'),
);
