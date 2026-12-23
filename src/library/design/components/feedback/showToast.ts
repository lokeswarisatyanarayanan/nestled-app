import { haptics } from '@/library/haptics/haptics';

import { hideMessage, showMessage } from './messageStore';
import type { SurfaceName } from '../../theme/colors';

export interface ToastPlacement {
  footerButtons?: number;
  aboveTabBar?: boolean;
}

export interface ToastOptions extends ToastPlacement {
  title: string;
  onUndo?: () => void;
  surface?: SurfaceName;
}

export const showToast = {
  success: (options: ToastOptions) => {
    if (!options.onUndo) haptics.success();
    showMessage({ text: options.title, onUndo: options.onUndo });
  },
  error: (options: ToastOptions) => {
    haptics.error();
    showMessage({ text: options.title, tone: 'failed' });
  },
  info: (options: ToastOptions) => showMessage({ text: options.title, onUndo: options.onUndo }),
  hide: hideMessage,
};
