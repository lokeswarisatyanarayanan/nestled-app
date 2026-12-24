import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useGroceryMutation } from './useGroceryMutation';
import { useMasterList } from './useMasterList';
import { groceryWrites } from '../data/groceryData';
import { categoryOfName } from '../domain/MasterItem';

export function useRestock(): (names: string[]) => void {
  const { familyId, userId } = useCurrentSession();
  const masterList = useMasterList();
  const restock = useGroceryMutation((names: string[]) =>
    groceryWrites.restock({
      familyId,
      userId,
      items: names.map(name => ({ name, category: categoryOfName(masterList, name) })),
    }),
  );

  return (names: string[]) => {
    if (names.length > 0) restock.mutate(names);
  };
}
