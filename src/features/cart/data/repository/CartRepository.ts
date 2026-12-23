import {
  addDocument,
  updateDocument,
  deleteDocument,
  queryCollection,
  queryHelpers,
} from '@/library/firebase/firestore/client';
import type { QueryConstraint } from '@react-native-firebase/firestore';

import type {
  CartItem,
  CartItemStatus,
  CartMember,
  SuggestedItem,
  ICartRepository,
  AddToCartInput,
} from '../../domain';

const CART_ITEMS_COLLECTION = 'cartItems';
const MEMBERS_COLLECTION = 'familyMembers';
const SUGGESTED_ITEMS_COLLECTION = 'suggestedItems';

// Firestore document types
interface FirestoreCartItem {
  groceryItemId: string;
  name: string;
  iconUrl: string;
  quantity: number;
  addedById: string;
  category: string;
  note?: string;
  isOnline?: boolean;
  assignedToId?: string;
  status: CartItemStatus;
  familyId: string;
  createdAt: Date;
  updatedAt: Date;
}

interface FirestoreMember {
  name: string;
  initials: string;
  color: string;
  familyId: string;
  isAppUser?: boolean;
}

interface FirestoreSuggestedItem {
  name: string;
  iconUrl: string;
  fromList: string;
  category: string;
  familyId: string;
}

// Helper to convert Firestore timestamp to Date
function toDate(value: unknown): Date {
  if (value instanceof Date) return value;
  // Firestore Timestamp has toDate() method
  if (value && typeof value === 'object' && 'toDate' in value) {
    return (value as { toDate: () => Date }).toDate();
  }
  return new Date(value as string | number);
}

// Mappers
function mapCartItem(doc: FirestoreCartItem & { id: string }): CartItem {
  return {
    id: doc.id,
    groceryItemId: doc.groceryItemId,
    name: doc.name,
    iconUrl: doc.iconUrl,
    quantity: doc.quantity,
    addedById: doc.addedById,
    category: doc.category,
    note: doc.note,
    isOnline: doc.isOnline,
    assignedToId: doc.assignedToId,
    status: doc.status,
    familyId: doc.familyId,
    createdAt: toDate(doc.createdAt),
    updatedAt: toDate(doc.updatedAt),
  };
}

function mapMember(doc: FirestoreMember & { id: string }): CartMember {
  return {
    id: doc.id,
    name: doc.name,
    initials: doc.initials,
    color: doc.color,
    isAppUser: doc.isAppUser,
  };
}

function mapSuggestedItem(doc: FirestoreSuggestedItem & { id: string }): SuggestedItem {
  return {
    id: doc.id,
    name: doc.name,
    iconUrl: doc.iconUrl,
    fromList: doc.fromList,
    category: doc.category,
  };
}

export const cartRepository: ICartRepository = {
  async getCartItems(familyId: string): Promise<CartItem[]> {
    // Note: Using where + orderBy requires a composite index in Firestore
    // For now, just filter by familyId and sort client-side
    const docs = await queryCollection<FirestoreCartItem>(CART_ITEMS_COLLECTION, [
      queryHelpers.where('familyId', '==', familyId),
    ] as QueryConstraint[]);
    const items = docs.map(mapCartItem);
    // Sort by createdAt descending client-side
    return items.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  async addToCart(input: AddToCartInput): Promise<CartItem> {
    const now = new Date();
    const docData: Omit<FirestoreCartItem, 'note' | 'isOnline' | 'assignedToId'> & {
      note?: string;
      isOnline?: boolean;
      assignedToId?: string;
    } = {
      groceryItemId: input.groceryItemId,
      name: input.name,
      iconUrl: input.iconUrl,
      quantity: input.quantity,
      addedById: input.addedById,
      category: input.category,
      familyId: input.familyId,
      status: 'need',
      createdAt: now,
      updatedAt: now,
    };

    // Only add optional fields if they have values (Firestore doesn't accept undefined)
    if (input.note) {
      docData.note = input.note;
    }

    const id = await addDocument(CART_ITEMS_COLLECTION, docData);
    return {
      id,
      groceryItemId: docData.groceryItemId,
      name: docData.name,
      iconUrl: docData.iconUrl,
      quantity: docData.quantity,
      addedById: docData.addedById,
      category: docData.category,
      familyId: docData.familyId,
      status: docData.status,
      createdAt: docData.createdAt,
      updatedAt: docData.updatedAt,
      note: docData.note,
    };
  },

  async updateQuantity(itemId: string, quantity: number): Promise<void> {
    await updateDocument(CART_ITEMS_COLLECTION, itemId, {
      quantity,
      updatedAt: new Date(),
    });
  },

  async updateStatus(itemId: string, status: CartItemStatus): Promise<void> {
    await updateDocument(CART_ITEMS_COLLECTION, itemId, {
      status,
      updatedAt: new Date(),
    });
  },

  async updateNote(itemId: string, note: string | undefined): Promise<void> {
    await updateDocument(CART_ITEMS_COLLECTION, itemId, {
      note: note || null,
      updatedAt: new Date(),
    });
  },

  async assignToMember(itemId: string, memberId: string | undefined): Promise<void> {
    await updateDocument(CART_ITEMS_COLLECTION, itemId, {
      assignedToId: memberId || null,
      updatedAt: new Date(),
    });
  },

  async removeFromCart(itemId: string): Promise<void> {
    await deleteDocument(CART_ITEMS_COLLECTION, itemId);
  },

  async removePickedUpItems(familyId: string): Promise<void> {
    const pickedUpItems = await queryCollection<FirestoreCartItem>(CART_ITEMS_COLLECTION, [
      queryHelpers.where('familyId', '==', familyId),
      queryHelpers.where('status', '==', 'picked_up'),
    ] as QueryConstraint[]);

    await Promise.all(pickedUpItems.map(item => deleteDocument(CART_ITEMS_COLLECTION, item.id)));
  },

  async getMembers(familyId: string): Promise<CartMember[]> {
    const docs = await queryCollection<FirestoreMember>(MEMBERS_COLLECTION, [
      queryHelpers.where('familyId', '==', familyId),
    ] as QueryConstraint[]);
    return docs.map(mapMember);
  },

  async getSuggestedItems(familyId: string): Promise<SuggestedItem[]> {
    const docs = await queryCollection<FirestoreSuggestedItem>(SUGGESTED_ITEMS_COLLECTION, [
      queryHelpers.where('familyId', '==', familyId),
    ] as QueryConstraint[]);
    return docs.map(mapSuggestedItem);
  },
};
