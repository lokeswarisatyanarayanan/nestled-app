import { useCurrentSession } from '@/library/session/useCurrentSession';

import { useGroceryMutation } from './useGroceryMutation';
import { useMasterList } from './useMasterList';
import { groceryWrites } from '../data/groceryData';
import { categoryOfName } from '../domain/MasterItem';

interface NamedItem {
  name: string;
}

export function useClaimItemMutation() {
  const { familyId, userId } = useCurrentSession();
  const masterList = useMasterList();

  return useGroceryMutation(({ name }: NamedItem) =>
    groceryWrites.claimItem({
      familyId,
      userId,
      name,
      category: categoryOfName(masterList, name),
      gettingById: userId,
    }),
  );
}

export function useMarkOutMutation() {
  const { familyId, userId } = useCurrentSession();
  const masterList = useMasterList();

  return useGroceryMutation(({ name }: NamedItem) =>
    groceryWrites.markOut({
      familyId,
      userId,
      name,
      category: categoryOfName(masterList, name),
      gettingById: null,
    }),
  );
}
