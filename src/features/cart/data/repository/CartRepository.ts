import { createDocumentId } from '@/library/database/createDocumentId';
import { database } from '@/library/database/database';
import type { DocumentData } from '@/library/database/databaseTypes';

import type {
  CartItem,
  CartItemStatus,
  CartMember,
  SuggestedItem,
  ICartRepository,
  AddToCartInput,
} from '../../domain';
import { sortNewestFirst } from '../../domain';

const CART_ITEMS_COLLECTION = 'cartItems';
const MEMBERS_COLLECTION = 'familyMembers';
const SUGGESTED_ITEMS_COLLECTION = 'suggestedItems';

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
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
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

function whereFamily(familyId: string) {
  return [{ field: 'familyId', equals: familyId }];
}

export const cartRepository: ICartRepository = {
  subscribeToCartItems(familyId, onData, onError) {
    return database.subscribeToQuery<FirestoreCartItem>(
      CART_ITEMS_COLLECTION,
      whereFamily(familyId),
      documents => onData(sortNewestFirst(documents.map(mapCartItem))),
      onError,
    );
  },

  subscribeToMembers(familyId, onData, onError) {
    return database.subscribeToQuery<FirestoreMember>(
      MEMBERS_COLLECTION,
      whereFamily(familyId),
      documents => onData(documents.map(mapMember)),
      onError,
    );
  },

  subscribeToSuggestedItems(familyId, onData, onError) {
    return database.subscribeToQuery<FirestoreSuggestedItem>(
      SUGGESTED_ITEMS_COLLECTION,
      whereFamily(familyId),
      documents => onData(documents.map(mapSuggestedItem)),
      onError,
    );
  },

  async addToCart(input: AddToCartInput): Promise<void> {
    const now = database.serverTime;
    const document: DocumentData = {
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

    if (input.note) {
      document.note = input.note;
    }

    await database.setDocument(CART_ITEMS_COLLECTION, createDocumentId(), { ...document });
  },

  async updateQuantity(itemId: string, quantity: number): Promise<void> {
    await database.updateDocument(CART_ITEMS_COLLECTION, itemId, {
      quantity,
      updatedAt: database.serverTime,
    });
  },

  async updateStatus(itemId: string, status: CartItemStatus): Promise<void> {
    await database.updateDocument(CART_ITEMS_COLLECTION, itemId, {
      status,
      updatedAt: database.serverTime,
    });
  },

  async updateNote(itemId: string, note: string | undefined): Promise<void> {
    await database.updateDocument(CART_ITEMS_COLLECTION, itemId, {
      note: note || null,
      updatedAt: database.serverTime,
    });
  },

  async assignToMember(itemIds: string[], memberId: string): Promise<void> {
    const updatedAt = database.serverTime;
    await database.runBatch(batch => {
      itemIds.forEach(itemId => {
        batch.update(CART_ITEMS_COLLECTION, itemId, { assignedToId: memberId, updatedAt });
      });
    });
  },

  async removeFromCart(itemIds: string[]): Promise<void> {
    await database.runBatch(batch => {
      itemIds.forEach(itemId => {
        batch.delete(CART_ITEMS_COLLECTION, itemId);
      });
    });
  },
};
