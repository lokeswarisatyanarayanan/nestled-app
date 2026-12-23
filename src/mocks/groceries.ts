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

const LIST = [
  { name: 'Coffee beans', addedById: DEV.id, minutesOld: 24 },
  { name: 'Oat milk', addedById: MARA.id, minutesOld: 190 },
  { name: 'Dish soap', addedById: MARA.id, minutesOld: 200 },
  { name: 'Bread', addedById: DEV.id, minutesOld: 1500 },
];

export const MOCK_CART_ITEMS = LIST.map(item => ({
  id: houseDocumentId(item.name),
  groceryItemId: slugOf(item.name),
  name: item.name,
  iconUrl: '',
  quantity: 1,
  addedById: item.addedById,
  category: categoryOf(item.name).name,
  status: 'need',
  familyId: MOCK_FAMILY_ID,
  createdAt: minutesAgo(item.minutesOld),
  updatedAt: minutesAgo(item.minutesOld),
}));

const KITCHEN: { name: string; state: 'plenty' | 'low' | 'out' }[] = [
  { name: 'Coffee beans', state: 'out' },
  { name: 'Oat milk', state: 'low' },
  { name: 'Dish soap', state: 'low' },
  { name: 'Bread', state: 'low' },
  { name: 'Rice', state: 'plenty' },
];

export const MOCK_INVENTORY_ITEMS = KITCHEN.map(item => ({
  id: houseDocumentId(item.name),
  name: item.name,
  iconUrl: '',
  room: categoryOf(item.name).room,
  state: item.state,
  lastBoughtAt: daysAgo(21),
  familyId: MOCK_FAMILY_ID,
}));
