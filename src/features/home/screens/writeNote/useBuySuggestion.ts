import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';

import {
  findItemInText,
  masterItemNamesQueryOptions,
  useMarkOutMutation,
} from '@/features/groceries';
import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';

export function useBuySuggestion(draft: string) {
  const namesQuery = useQuery(masterItemNamesQueryOptions());
  const markOut = useMarkOutMutation();
  const [answeredFor, setAnsweredFor] = useState<string | null>(null);
  const item = findItemInText(draft, namesQuery.data ?? []);

  return {
    item: item && item !== answeredFor ? item : null,
    question: item ? `Mark ${item.toLowerCase()} as out in the kitchen?` : '',
    markOut: () => {
      if (!item) return;
      markOut.mutate({ name: item });
      haptics.medium();
      setAnsweredFor(item);
      showToast.success({ title: `${item} is on the list`, footerButtons: 1 });
    },
    justANote: () => setAnsweredFor(item),
  };
}
