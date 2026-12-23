import type { CartItem, CartItemStatus, CartMember, SuggestedItem } from '../entities';

export interface AddToCartInput {
  groceryItemId: string;
  name: string;
  iconUrl: string;
  quantity: number;
  addedById: string;
  category: string;
  familyId: string;
  note?: string;
}

export type StopListening = () => void;

export type OnData<T> = (data: T) => void;

export type OnError = (error: Error) => void;

export interface ICartRepository {
  subscribeToCartItems(
    familyId: string,
    onData: OnData<CartItem[]>,
    onError: OnError,
  ): StopListening;
  subscribeToMembers(
    familyId: string,
    onData: OnData<CartMember[]>,
    onError: OnError,
  ): StopListening;
  subscribeToSuggestedItems(
    familyId: string,
    onData: OnData<SuggestedItem[]>,
    onError: OnError,
  ): StopListening;

  addToCart(input: AddToCartInput): Promise<void>;
  updateQuantity(itemId: string, quantity: number): Promise<void>;
  updateStatus(itemId: string, status: CartItemStatus): Promise<void>;
  updateNote(itemId: string, note: string | undefined): Promise<void>;
  assignToMember(itemIds: string[], memberId: string): Promise<void>;
  removeFromCart(itemIds: string[]): Promise<void>;
}
