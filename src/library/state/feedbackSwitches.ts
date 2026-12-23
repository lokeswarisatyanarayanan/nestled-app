import { reportError } from '@/library/error/reportError';
import { saveItem } from '@/library/storage/secureStore';

import { useAppStore } from './useAppStore';

function remember(key: string, isOn: boolean): void {
  saveItem(key, isOn ? 'true' : 'false').catch(error => reportError(`remember ${key}`, error));
}

export function turnSounds(isOn: boolean): void {
  useAppStore.getState().app.setSoundsOn(isOn);
  remember('soundsOn', isOn);
}

export function turnBuzz(isOn: boolean): void {
  useAppStore.getState().app.setBuzzOn(isOn);
  remember('buzzOn', isOn);
}
