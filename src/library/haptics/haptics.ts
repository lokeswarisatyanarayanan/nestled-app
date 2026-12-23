import * as Haptics from 'expo-haptics';

import { useAppStore } from '@/library/state/useAppStore';

function play(effect: () => Promise<void>): void {
  if (!useAppStore.getState().app.buzzOn) return;
  effect().catch(() => undefined);
}

export const haptics = {
  select: () => play(() => Haptics.selectionAsync()),
  light: () => play(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  key: () => play(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid)),
  heavy: () => play(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)),
  medium: () => play(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  success: () => play(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  warning: () => play(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
  error: () => play(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)),
};

export type HapticName = keyof typeof haptics;
