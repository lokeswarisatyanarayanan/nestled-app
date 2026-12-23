import { MOCK_FAMILY_ID } from './house';
import { daysAgo, minutesAgo } from './mockDates';
import { DEV, MARA } from './people';

interface MockCategory {
  slug: string;
  name: string;
  items: string[];
}

const CATALOGUE: MockCategory[] = [
  {
    slug: 'fruits-and-vegetables',
    name: 'Fruits and Vegetables',
    items: [
      'Onion',
      'Tomato',
      'Potato',
      'Green Chilli',
      'Curry Leaves',
      'Coriander',
      'Banana',
      'Lemon',
      'Ginger',
      'Garlic',
    ],
  },
  {
    slug: 'dairy-and-meat',
    name: 'Dairy and Meat',
    items: ['Milk', 'Curd', 'Paneer', 'Eggs', 'Butter', 'Ghee', 'Chicken Breast'],
  },
  {
    slug: 'pantry',
    name: 'Pantry',
    items: ['Rice', 'Atta', 'Toor Dal', 'Oil', 'Sugar', 'Salt', 'Bread', 'Maggi'],
  },
  {
    slug: 'sauces-and-snacks',
    name: 'Sauces and Snacks',
    items: ['Biscuits', 'Ketchup', 'Pickle'],
  },
  { slug: 'drinks', name: 'Drinks', items: ['Coffee', 'Tea', 'Juice'] },
  {
    slug: 'cleaning',
    name: 'Cleaning',
    items: ['Dishwash', 'Laundry Detergent', 'Garbage Bags', 'Floor Cleaner', 'Toilet Paper'],
  },
  {
    slug: 'bathroom-and-health',
    name: 'Bathroom and Health',
    items: ['Soap', 'Shampoo', 'Toothpaste'],
  },
  { slug: 'pets', name: 'Pets', items: ['Cat Food', 'Dog Food', 'Litter'] },
];

function normaliseName(name: string): string {
  return name.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase();
}

function slugOf(name: string): string {
  return normaliseName(name).replace(/\s+/g, '-');
}

function houseDocumentId(name: string): string {
  return `${MOCK_FAMILY_ID}_${normaliseName(name)}`;
}

function categoryNameOf(itemName: string): string | null {
  return CATALOGUE.find(category => category.items.includes(itemName))?.name ?? null;
}

export const MOCK_GROCERY_CATEGORIES = CATALOGUE.map((category, index) => ({
  id: category.slug,
  name: category.name,
  slug: category.slug,
  order: index,
}));

export const MOCK_GROCERY_ITEMS = CATALOGUE.flatMap(category =>
  category.items.map(name => ({
    id: slugOf(name),
    name,
    category: category.name,
    'category-id': category.slug,
  })),
);

interface MockListItem {
  name: string;
  quantity: number;
  unit: string | null;
  memo: string | null;
  reason: 'low' | 'out' | null;
  addedById: string;
  minutesOld: number;
}

const LIST: MockListItem[] = [
  {
    name: 'Milk',
    quantity: 2,
    unit: 'packets',
    memo: null,
    reason: 'low',
    addedById: MARA.id,
    minutesOld: 200,
  },
  {
    name: 'Coffee',
    quantity: 1,
    unit: null,
    memo: null,
    reason: 'out',
    addedById: MARA.id,
    minutesOld: 190,
  },
  {
    name: 'Dishwash',
    quantity: 1,
    unit: null,
    memo: null,
    reason: 'low',
    addedById: MARA.id,
    minutesOld: 180,
  },
  {
    name: 'Bread',
    quantity: 1,
    unit: null,
    memo: null,
    reason: 'low',
    addedById: MARA.id,
    minutesOld: 170,
  },
  {
    name: 'Birthday candles',
    quantity: 1,
    unit: null,
    memo: 'The number ones, 3 and 0',
    reason: null,
    addedById: DEV.id,
    minutesOld: 24,
  },
];

export const MOCK_CART_ITEMS = LIST.map(item => ({
  id: houseDocumentId(item.name),
  name: item.name,
  category: categoryNameOf(item.name),
  quantity: item.quantity,
  unit: item.unit,
  memo: item.memo,
  status: 'need',
  reason: item.reason,
  addedById: item.addedById,
  gettingById: null,
  familyId: MOCK_FAMILY_ID,
  createdAt: minutesAgo(item.minutesOld),
  updatedAt: minutesAgo(item.minutesOld),
}));

const KITCHEN: { name: string; state: 'plenty' | 'low' | 'out' }[] = [
  { name: 'Milk', state: 'low' },
  { name: 'Curd', state: 'plenty' },
  { name: 'Eggs', state: 'plenty' },
  { name: 'Rice', state: 'plenty' },
  { name: 'Bread', state: 'low' },
  { name: 'Coffee', state: 'out' },
  { name: 'Dishwash', state: 'low' },
];

export const MOCK_INVENTORY_ITEMS = KITCHEN.map(item => ({
  id: houseDocumentId(item.name),
  name: item.name,
  category: categoryNameOf(item.name),
  state: item.state,
  lastBoughtAt: daysAgo(21),
  updatedById: MARA.id,
  updatedAt: daysAgo(1),
  familyId: MOCK_FAMILY_ID,
}));
