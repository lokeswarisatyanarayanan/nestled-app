import { MOCK_FAMILY_ID } from './house';
import { daysAgo, minutesAgo } from './mockDates';
import { DEV, MARA } from './people';

interface MockCategory {
  slug: string;
  name: string;
  emoji: string;
  room: 'fridge' | 'pantry' | 'bathroom' | 'cleaning' | 'misc';
  items: string[];
}

const CATALOGUE: MockCategory[] = [
  {
    slug: 'pantry',
    name: 'Pantry',
    emoji: '🫙',
    room: 'pantry',
    items: ['Coffee beans', 'Rice', 'Pasta', 'Olive oil'],
  },
  {
    slug: 'dairy-and-fridge',
    name: 'Dairy and fridge',
    emoji: '🥛',
    room: 'fridge',
    items: ['Oat milk', 'Milk', 'Eggs', 'Butter', 'Cheese'],
  },
  {
    slug: 'produce',
    name: 'Produce',
    emoji: '🍌',
    room: 'pantry',
    items: ['Bananas', 'Onions', 'Garlic'],
  },
  { slug: 'bakery', name: 'Bakery', emoji: '🍞', room: 'pantry', items: ['Bread'] },
  {
    slug: 'meat-and-seafood',
    name: 'Meat and seafood',
    emoji: '🍗',
    room: 'fridge',
    items: ['Chicken breast'],
  },
  { slug: 'frozen', name: 'Frozen', emoji: '🧊', room: 'fridge', items: ['Frozen veggies'] },
  {
    slug: 'household',
    name: 'Household',
    emoji: '🧽',
    room: 'cleaning',
    items: ['Dish soap', 'Paper towels', 'Toilet paper', 'Trash bags', 'Laundry detergent'],
  },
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

function categoryOf(itemName: string): MockCategory {
  return CATALOGUE.find(category => category.items.includes(itemName)) ?? CATALOGUE[0];
}

export const MOCK_GROCERY_CATEGORIES = CATALOGUE.map((category, index) => ({
  id: category.slug,
  name: category.name,
  slug: category.slug,
  emoji: category.emoji,
  order: index,
}));

export const MOCK_GROCERY_ITEMS = CATALOGUE.flatMap(category =>
  category.items.map(name => ({
    id: slugOf(name),
    name,
    category: category.name,
    'category-id': category.slug,
    emoji: category.emoji,
    defaultQuantity: 1,
    unit: 'pack',
    frequency: 'weekly',
  })),
);

const LIST: { name: string; reason: 'low' | 'out'; addedById: string; minutesOld: number }[] = [
  { name: 'Coffee beans', reason: 'out', addedById: DEV.id, minutesOld: 1500 },
  { name: 'Oat milk', reason: 'low', addedById: MARA.id, minutesOld: 200 },
  { name: 'Dish soap', reason: 'low', addedById: MARA.id, minutesOld: 190 },
  { name: 'Bread', reason: 'low', addedById: DEV.id, minutesOld: 24 },
];

export const MOCK_CART_ITEMS = LIST.map(item => ({
  id: houseDocumentId(item.name),
  name: item.name,
  category: categoryOf(item.name).name,
  status: 'need',
  reason: item.reason,
  addedById: item.addedById,
  gettingById: null,
  familyId: MOCK_FAMILY_ID,
  createdAt: minutesAgo(item.minutesOld),
  updatedAt: minutesAgo(item.minutesOld),
}));

const KITCHEN: { name: string; state: 'plenty' | 'low' | 'out'; updatedById: string }[] = [
  { name: 'Coffee beans', state: 'out', updatedById: DEV.id },
  { name: 'Oat milk', state: 'low', updatedById: MARA.id },
  { name: 'Dish soap', state: 'low', updatedById: MARA.id },
  { name: 'Bread', state: 'low', updatedById: DEV.id },
  { name: 'Rice', state: 'plenty', updatedById: MARA.id },
];

export const MOCK_INVENTORY_ITEMS = KITCHEN.map(item => ({
  id: houseDocumentId(item.name),
  name: item.name,
  category: categoryOf(item.name).name,
  state: item.state,
  lastBoughtAt: daysAgo(21),
  updatedById: item.updatedById,
  updatedAt: daysAgo(1),
  familyId: MOCK_FAMILY_ID,
}));
