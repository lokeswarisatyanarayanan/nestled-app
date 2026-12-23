import * as SecureStore from 'expo-secure-store';

const PREFIX = 'APP__';

const withPrefix = (key: string) => `${PREFIX}${key}`;

export async function saveItem<T>(key: string, value: T): Promise<void> {
  const stringValue = JSON.stringify(value);
  await SecureStore.setItemAsync(withPrefix(key), stringValue);
}

export async function getItem<T>(key: string): Promise<T | null> {
  const raw = await SecureStore.getItemAsync(withPrefix(key));
  if (!raw) return null;
  return JSON.parse(raw) as T;
}

export async function deleteItem(key: string): Promise<void> {
  await SecureStore.deleteItemAsync(withPrefix(key));
}
