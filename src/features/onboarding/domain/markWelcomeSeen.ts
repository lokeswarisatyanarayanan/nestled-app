import { reportError } from '@/library/error/reportError';
import { useAppStore } from '@/library/state/useAppStore';
import { saveItem } from '@/library/storage/secureStore';

const ONBOARDED_KEY = 'onboarded';

export function markWelcomeSeen(): void {
  useAppStore.getState().app.setOnboarded(true);
  saveItem(ONBOARDED_KEY, 'true').catch(error => reportError('remember the welcome', error));
}
