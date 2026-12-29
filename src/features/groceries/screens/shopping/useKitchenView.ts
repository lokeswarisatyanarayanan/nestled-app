import { useEffect, useState } from 'react';

import { useQuery } from '@tanstack/react-query';

import { useCurrentSession } from '@/library/session/useCurrentSession';

import { sortByCategory } from '../../domain/categoryGroups';
import type { KitchenItem } from '../../domain/KitchenItem';
import { pressedFromLevel } from '../../domain/kitchenLevelChange';
import {
  kitchenSections,
  LEVEL_WORDS,
  levelRowLabel,
  levelsById,
  nextLevel,
  type HeldLevels,
} from '../../domain/kitchenSections';
import type { Level } from '../../domain/Level';
import { kitchenItemsQueryOptions } from '../../query/kitchenItemsQueryOptions';
import { useKitchenLevelChange } from '../../query/useKitchenLevelChange';
import { useMasterList } from '../../query/useMasterList';

const PILL_TONES: Record<Level, 'fine' | 'low' | 'out'> = {
  plenty: 'fine',
  low: 'low',
  out: 'out',
};

export interface KitchenRow {
  id: string;
  name: string;
  levelWord: string;
  tone: 'fine' | 'low' | 'out';
  spokenLabel: string;
  moveOn: () => void;
}

export function useKitchenView(visit: number) {
  const { familyId } = useCurrentSession();
  const masterList = useMasterList();
  const kitchenQuery = useQuery(kitchenItemsQueryOptions(familyId));
  const changeKitchenLevel = useKitchenLevelChange();
  const [held, setHeld] = useState<HeldLevels | null>(null);
  const categoryOrder = masterList.categories.map(category => category.name);
  const items = sortByCategory(kitchenQuery.data ?? [], categoryOrder);
  const sections = kitchenSections(items, held);

  useEffect(() => setHeld(null), [visit]);

  const toRow = (item: KitchenItem): KitchenRow => ({
    id: item.id,
    name: item.name,
    levelWord: LEVEL_WORDS[item.level],
    tone: PILL_TONES[item.level],
    spokenLabel: levelRowLabel(item.name, item.level),
    moveOn: () => {
      setHeld(current => current ?? levelsById(items));
      changeKitchenLevel(item.name, item.category, pressedFromLevel(nextLevel(item.level)));
    },
  });

  return {
    isLoading: kitchenQuery.isPending,
    hasFailed: kitchenQuery.isError && !kitchenQuery.data,
    tryAgain: () => void kitchenQuery.refetch(),
    isEmpty: items.length === 0,
    runningOutRows: sections.runningOut.map(toRow),
    fineRows: sections.fine.map(toRow),
  };
}

export type Kitchen = ReturnType<typeof useKitchenView>;
