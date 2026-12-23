import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';

import { masterCategoriesQueryOptions, masterItemsQueryOptions } from './masterListQueryOptions';
import { EMPTY_MASTER_LIST, type MasterList } from '../domain/MasterItem';

export function useMasterList(): MasterList {
  const itemsQuery = useQuery(masterItemsQueryOptions());
  const categoriesQuery = useQuery(masterCategoriesQueryOptions());

  return useMemo(
    () =>
      itemsQuery.data && categoriesQuery.data
        ? { items: itemsQuery.data, categories: categoriesQuery.data }
        : EMPTY_MASTER_LIST,
    [itemsQuery.data, categoriesQuery.data],
  );
}
