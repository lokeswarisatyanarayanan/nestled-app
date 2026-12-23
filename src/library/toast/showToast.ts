import Toast from 'react-native-toast-message';

interface ToastOptions {
  title: string;
  message?: string;
  duration?: number;
}

export const showToast = {
  success: ({ title, message, duration = 3000 }: ToastOptions) => {
    Toast.show({
      type: 'success',
      text1: title,
      text2: message,
      visibilityTime: duration,
      topOffset: 60,
    });
  },

  error: ({ title, message, duration = 4000 }: ToastOptions) => {
    Toast.show({
      type: 'error',
      text1: title,
      text2: message,
      visibilityTime: duration,
      topOffset: 60,
    });
  },

  info: ({ title, message, duration = 3000 }: ToastOptions) => {
    Toast.show({
      type: 'info',
      text1: title,
      text2: message,
      visibilityTime: duration,
      topOffset: 60,
    });
  },

  hide: () => {
    Toast.hide();
  },
};
