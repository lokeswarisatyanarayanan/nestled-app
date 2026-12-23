import type { GroceryCategory, GroceryItem } from '../entities';

export type StopListening = () => void;

export type OnData<T> = (data: T) => void;

export type OnError = (error: Error) => void;

export interface IGroceryRepository {
  subscribeToItems(onData: OnData<GroceryItem[]>, onError: OnError): StopListening;
  subscribeToCategories(onData: OnData<GroceryCategory[]>, onError: OnError): StopListening;
}
