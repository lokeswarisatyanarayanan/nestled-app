import Toast from 'react-native-toast-message';

interface ToastOptions {
  title: string;
  message?: string;
  duration?: number;
  onUndo?: () => void;
  bottomOffset?: number;
}

const DEFAULT_DURATION = 3000;
const UNDO_DURATION = 6000;
const DEFAULT_BOTTOM_OFFSET = 106;

function show(type: 'success' | 'error' | 'info', options: ToastOptions): void {
  Toast.show({
    type,
    text1: options.title,
    text2: options.message,
    position: 'bottom',
    bottomOffset: options.bottomOffset ?? DEFAULT_BOTTOM_OFFSET,
    visibilityTime: options.duration ?? (options.onUndo ? UNDO_DURATION : DEFAULT_DURATION),
    props: { onUndo: options.onUndo },
  });
}

export const showToast = {
  success: (options: ToastOptions) => show('success', options),
  error: (options: ToastOptions) => show('error', { duration: 4000, ...options }),
  info: (options: ToastOptions) => show('info', options),
  hide: () => {
    Toast.hide();
  },
};
