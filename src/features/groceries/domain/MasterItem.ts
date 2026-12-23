export interface MasterItem {
  id: string;
  name: string;
  category: string;
  categoryId: string;
}

export interface MasterCategory {
  id: string;
  name: string;
  order: number;
}

export interface MasterList {
  categories: MasterCategory[];
  items: MasterItem[];
}

export const EMPTY_MASTER_LIST: MasterList = { categories: [], items: [] };

export function sortCategoriesByOrder(categories: MasterCategory[]): MasterCategory[] {
  return [...categories].sort((first, second) => first.order - second.order);
}

export function categoryOfName(masterList: MasterList, name: string): string | null {
  const normalisedName = name.normalize('NFC').trim().toLocaleLowerCase();
  const match = masterList.items.find(item => item.name.toLocaleLowerCase() === normalisedName);
  return match?.category ?? null;
}
