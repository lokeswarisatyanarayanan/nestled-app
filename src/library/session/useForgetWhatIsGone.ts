import { useEffect, useRef } from 'react';

import { useQueryClient } from '@tanstack/react-query';

import { forgetQueriesAbout } from '@/library/query/liveQueryScope';

export function useForgetWhatIsGone(userId: string, familyId: string): void {
  const queryClient = useQueryClient();
  const previousIds = useRef<string[]>([]);

  useEffect(() => {
    const currentIds = [userId, familyId];
    const goneIds = previousIds.current.filter(id => id !== '' && !currentIds.includes(id));
    previousIds.current = currentIds;
    if (goneIds.length > 0) forgetQueriesAbout(queryClient, goneIds);
  }, [queryClient, userId, familyId]);
}
