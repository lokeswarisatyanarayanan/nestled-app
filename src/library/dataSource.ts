export type DataSource = 'mock' | 'firebase';

export const dataSource: DataSource =
  process.env.EXPO_PUBLIC_DATA_SOURCE === 'firebase' ? 'firebase' : 'mock';
