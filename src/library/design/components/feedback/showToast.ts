import { initialWindowMetrics } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import { haptics } from '@/library/haptics/haptics';

import type { SurfaceName } from '../../theme/colors';

export interface ToastPlacement {
  footerButtons?: number;
  aboveTabBar?: boolean;
}

export interface ToastOptions extends ToastPlacement {
  title: string;
  message?: string;
  duration?: number;
  onUndo?: () => void;
  surface?: SurfaceName;
}

const DEFAULT_DURATION = 3000;
const UNDO_DURATION = 6000;
const ERROR_DURATION = 4000;
const FOOTER_BUTTON_HEIGHT = 64;
const OFFSET_ABOVE_TABS = 106;
const OFFSET_ABOVE_FOOTER = 40;
const OFFSET_WITHOUT_FOOTER = 30;

function bottomOffsetFor({ footerButtons = 0, aboveTabBar = false }: ToastPlacement): number {
  const safeAreaBottom = aboveTabBar ? 0 : (initialWindowMetrics?.insets.bottom ?? 0);
  if (footerButtons === 0) {
    return (aboveTabBar ? OFFSET_ABOVE_TABS : OFFSET_WITHOUT_FOOTER) + safeAreaBottom;
  }
  return (
    footerButtons * FOOTER_BUTTON_HEIGHT +
    (aboveTabBar ? OFFSET_ABOVE_TABS : OFFSET_ABOVE_FOOTER) +
    safeAreaBottom
  );
}

function show(type: 'success' | 'error' | 'info', options: ToastOptions): void {
  Toast.show({
    type,
    text1: options.title,
    text2: options.message,
    position: 'bottom',
    bottomOffset: bottomOffsetFor(options),
    visibilityTime: options.duration ?? (options.onUndo ? UNDO_DURATION : DEFAULT_DURATION),
    props: { onUndo: options.onUndo, surface: options.surface ?? 'paper' },
  });
}

export const showToast = {
  success: (options: ToastOptions) => {
    if (!options.onUndo) haptics.success();
    show('success', options);
  },
  error: (options: ToastOptions) => {
    haptics.error();
    show('error', { duration: ERROR_DURATION, ...options });
  },
  info: (options: ToastOptions) => show('info', options),
  hide: () => {
    Toast.hide();
  },
};
