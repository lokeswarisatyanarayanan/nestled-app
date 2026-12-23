import { useEffect } from 'react';

import { create } from 'zustand';

import { getItem, saveItem } from '@/library/storage/secureStore';

const STORAGE_KEY = 'notificationsSeenAt';

interface NotificationsSeenState {
  seenAt: number;
  hasLoaded: boolean;
  setSeenAt: (seenAt: number) => void;
}

const useNotificationsSeenStore = create<NotificationsSeenState>(set => ({
  seenAt: 0,
  hasLoaded: false,
  setSeenAt: seenAt => set({ seenAt, hasLoaded: true }),
}));

export function useNotificationsSeen() {
  const seenAt = useNotificationsSeenStore(state => state.seenAt);
  const hasLoaded = useNotificationsSeenStore(state => state.hasLoaded);
  const setSeenAt = useNotificationsSeenStore(state => state.setSeenAt);

  useEffect(() => {
    if (hasLoaded) {
      return;
    }
    getItem<number>(STORAGE_KEY)
      .then(saved => setSeenAt(saved ?? 0))
      .catch(() => setSeenAt(0));
  }, [hasLoaded, setSeenAt]);

  const markAllSeen = () => {
    const now = Date.now();
    setSeenAt(now);
    saveItem(STORAGE_KEY, now).catch(() => undefined);
  };

  return { seenAt, hasLoaded, markAllSeen };
}
