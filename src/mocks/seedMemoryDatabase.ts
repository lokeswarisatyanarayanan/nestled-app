import { memoryAuthClient } from '@/library/auth/memoryAuthClient';
import { memoryDatabase } from '@/library/database/memoryDatabase';

import { MOCK_ACTIVITY } from './activity';
import {
  MOCK_CART_ITEMS,
  MOCK_GROCERY_CATEGORIES,
  MOCK_GROCERY_ITEMS,
  MOCK_INVENTORY_ITEMS,
} from './groceries';
import { MOCK_FAMILIES, MOCK_FAMILY_CODES, MOCK_FAMILY_MEMBERS } from './house';
import { MOCK_MONEY_ENTRIES, MOCK_SETTLEMENTS } from './money';
import { MOCK_NOTES } from './notes';
import { MARA, MOCK_PEOPLE } from './people';

function seedMasterList(): void {
  memoryDatabase.seed('groceryCategories', MOCK_GROCERY_CATEGORIES);
  memoryDatabase.seed('groceryItems', MOCK_GROCERY_ITEMS);
}

function seedHouse(): void {
  memoryDatabase.seed('families', MOCK_FAMILIES);
  memoryDatabase.seed('familyCodes', MOCK_FAMILY_CODES);
  memoryDatabase.seed('familyMembers', MOCK_FAMILY_MEMBERS);
}

function registerPeople(): void {
  MOCK_PEOPLE.forEach(person => memoryAuthClient.registerUser(person));
}

export function seedMemoryDatabase(): void {
  memoryDatabase.clear();
  seedHouse();
  seedMasterList();
  memoryDatabase.seed('cartItems', MOCK_CART_ITEMS);
  memoryDatabase.seed('inventoryItems', MOCK_INVENTORY_ITEMS);
  memoryDatabase.seed('notes', MOCK_NOTES);
  memoryDatabase.seed('moneyEntries', MOCK_MONEY_ENTRIES);
  memoryDatabase.seed('settlements', MOCK_SETTLEMENTS);
  memoryDatabase.seed('activity', MOCK_ACTIVITY);

  registerPeople();
  memoryAuthClient.signInAs(MARA);
}

export function seedEmptyHouse(): void {
  memoryDatabase.clear();
  seedHouse();
  seedMasterList();

  registerPeople();
  memoryAuthClient.signInAs(MARA);
}

export function seedBeforeAnyHouse(): void {
  memoryDatabase.clear();
  seedMasterList();

  registerPeople();
  memoryAuthClient.signInAs(null);
}
