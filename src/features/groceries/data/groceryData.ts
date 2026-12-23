import { database } from '@/library/database/database';

import { createCartItemsRepository } from './cartItemsRepository';
import { createGroceryWrites } from './groceryWrites';
import { createInventoryItemsRepository } from './inventoryItemsRepository';
import { createMasterListRepository } from './masterListRepository';
import { createShoppingTripsRepository } from './shoppingTripsRepository';

export const cartItemsRepository = createCartItemsRepository(database);
export const inventoryItemsRepository = createInventoryItemsRepository(database);
export const masterListRepository = createMasterListRepository(database);
export const shoppingTripsRepository = createShoppingTripsRepository(database);
export const groceryWrites = createGroceryWrites(database);
