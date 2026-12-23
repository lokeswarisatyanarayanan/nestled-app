import type {
  InventoryItem,
  InventoryState,
  RoomType,
  ItemRhythm,
  IInventoryRepository,
} from '../../domain';

const NESTLED_ICONS_BASE =
  'https://raw.githubusercontent.com/lokeswarisatyanarayanan/nestled-icons/main';

const daysAgo = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

const MOCK_INVENTORY_ITEMS: InventoryItem[] = [
  // Fridge items
  {
    id: 'inv-1',
    name: 'Milk',
    iconUrl: `${NESTLED_ICONS_BASE}/milk.png`,
    room: 'fridge',
    state: 'confident',
    rhythm: 'weekly',
    lastBoughtAt: daysAgo(3),
  },
  {
    id: 'inv-2',
    name: 'Eggs',
    iconUrl: `${NESTLED_ICONS_BASE}/eggs.png`,
    room: 'fridge',
    state: 'low',
    rhythm: 'weekly',
    lastBoughtAt: daysAgo(8),
  },
  {
    id: 'inv-3',
    name: 'Butter',
    iconUrl: `${NESTLED_ICONS_BASE}/butter.png`,
    room: 'fridge',
    state: 'confident',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(5),
  },
  {
    id: 'inv-4',
    name: 'Cheese',
    iconUrl: `${NESTLED_ICONS_BASE}/cheese.png`,
    room: 'fridge',
    state: 'out',
    rhythm: 'weekly',
    lastBoughtAt: daysAgo(14),
  },
  {
    id: 'inv-5',
    name: 'Yogurt',
    iconUrl: `${NESTLED_ICONS_BASE}/yogurt.png`,
    room: 'fridge',
    state: 'confident',
    rhythm: 'weekly',
    lastBoughtAt: daysAgo(2),
  },

  // Pantry items
  {
    id: 'inv-6',
    name: 'Rice',
    iconUrl: `${NESTLED_ICONS_BASE}/rice.png`,
    room: 'pantry',
    state: 'confident',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(10),
  },
  {
    id: 'inv-7',
    name: 'Pasta',
    iconUrl: `${NESTLED_ICONS_BASE}/pasta.png`,
    room: 'pantry',
    state: 'low',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(25),
  },
  {
    id: 'inv-8',
    name: 'Olive Oil',
    iconUrl: `${NESTLED_ICONS_BASE}/olive-oil.png`,
    room: 'pantry',
    state: 'confident',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(15),
  },
  {
    id: 'inv-9',
    name: 'Cereal',
    iconUrl: `${NESTLED_ICONS_BASE}/cereal.png`,
    room: 'pantry',
    state: 'out',
    rhythm: 'weekly',
    lastBoughtAt: daysAgo(12),
  },
  {
    id: 'inv-10',
    name: 'Bread',
    iconUrl: `${NESTLED_ICONS_BASE}/bread.png`,
    room: 'pantry',
    state: 'low',
    rhythm: 'weekly',
    lastBoughtAt: daysAgo(6),
  },

  // Bathroom items
  {
    id: 'inv-11',
    name: 'Toothpaste',
    iconUrl: `${NESTLED_ICONS_BASE}/toothpaste.png`,
    room: 'bathroom',
    state: 'confident',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(20),
  },
  {
    id: 'inv-12',
    name: 'Shampoo',
    iconUrl: `${NESTLED_ICONS_BASE}/shampoo.png`,
    room: 'bathroom',
    state: 'low',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(28),
  },
  {
    id: 'inv-13',
    name: 'Soap',
    iconUrl: `${NESTLED_ICONS_BASE}/soap.png`,
    room: 'bathroom',
    state: 'confident',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(10),
  },

  // Cleaning items
  {
    id: 'inv-14',
    name: 'Dish Soap',
    iconUrl: `${NESTLED_ICONS_BASE}/dish-soap.png`,
    room: 'cleaning',
    state: 'confident',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(18),
  },
  {
    id: 'inv-15',
    name: 'Paper Towels',
    iconUrl: `${NESTLED_ICONS_BASE}/paper-towels.png`,
    room: 'cleaning',
    state: 'low',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(22),
  },
  {
    id: 'inv-16',
    name: 'Trash Bags',
    iconUrl: `${NESTLED_ICONS_BASE}/trash-bags.png`,
    room: 'cleaning',
    state: 'out',
    rhythm: 'monthly',
    lastBoughtAt: daysAgo(35),
  },

  // Misc items
  {
    id: 'inv-17',
    name: 'Batteries',
    iconUrl: `${NESTLED_ICONS_BASE}/batteries.png`,
    room: 'misc',
    state: 'confident',
    rhythm: 'occasionally',
    lastBoughtAt: daysAgo(45),
  },
  {
    id: 'inv-18',
    name: 'Light Bulbs',
    iconUrl: `${NESTLED_ICONS_BASE}/light-bulb.png`,
    room: 'misc',
    state: 'low',
    rhythm: 'occasionally',
    lastBoughtAt: daysAgo(60),
  },
];

export const inventoryRepository: IInventoryRepository = {
  async getItems(): Promise<InventoryItem[]> {
    // TODO: Replace with Firebase Firestore call
    return Promise.resolve(MOCK_INVENTORY_ITEMS);
  },

  async updateItemState(itemId: string, state: InventoryState): Promise<void> {
    // TODO: Replace with Firebase Firestore update
    const item = MOCK_INVENTORY_ITEMS.find(i => i.id === itemId);
    if (item) {
      item.state = state;
    }
  },

  async updateItemRoom(itemId: string, room: RoomType): Promise<void> {
    // TODO: Replace with Firebase Firestore update
    const item = MOCK_INVENTORY_ITEMS.find(i => i.id === itemId);
    if (item) {
      item.room = room;
    }
  },

  async updateItemRhythm(itemId: string, rhythm: ItemRhythm): Promise<void> {
    // TODO: Replace with Firebase Firestore update
    const item = MOCK_INVENTORY_ITEMS.find(i => i.id === itemId);
    if (item) {
      item.rhythm = rhythm;
    }
  },

  async hideItem(itemId: string): Promise<void> {
    // TODO: Replace with Firebase Firestore update
    const item = MOCK_INVENTORY_ITEMS.find(i => i.id === itemId);
    if (item) {
      item.hidden = true;
    }
  },
};
