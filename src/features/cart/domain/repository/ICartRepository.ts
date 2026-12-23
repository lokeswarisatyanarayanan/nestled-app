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

export interface ICartRepository {
  // Cart items
  getCartItems(familyId: string): Promise<CartItem[]>;
  addToCart(input: AddToCartInput): Promise<CartItem>;
  updateQuantity(itemId: string, quantity: number): Promise<void>;
  updateStatus(itemId: string, status: CartItemStatus): Promise<void>;
  updateNote(itemId: string, note: string | undefined): Promise<void>;
  assignToMember(itemId: string, memberId: string | undefined): Promise<void>;
  removeFromCart(itemId: string): Promise<void>;
  removePickedUpItems(familyId: string): Promise<void>;

  // Members
  getMembers(familyId: string): Promise<CartMember[]>;

  // Suggestions
  getSuggestedItems(familyId: string): Promise<SuggestedItem[]>;
}
