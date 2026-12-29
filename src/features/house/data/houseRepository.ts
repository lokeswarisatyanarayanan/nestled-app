import { authClient } from '@/library/auth/authClient';
import { database } from '@/library/database/database';

import { createHouseRepository } from './createHouseRepository';
import type { HouseRepository } from '../domain/HouseRepository';

export const houseRepository: HouseRepository = createHouseRepository(database, authClient);
