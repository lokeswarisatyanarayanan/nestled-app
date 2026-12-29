export const groceryKeys = {
  listItems: (familyId: string) => ['groceries', familyId, 'listItems'] as const,
  kitchenItems: (familyId: string) => ['groceries', familyId, 'kitchenItems'] as const,
  activeTrip: (familyId: string) => ['groceries', familyId, 'activeTrip'] as const,
  masterItems: () => ['groceries', 'master', 'items'] as const,
  masterCategories: () => ['groceries', 'master', 'categories'] as const,
  masterItemNames: () => ['groceries', 'master', 'itemNames'] as const,
};
