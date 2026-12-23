import { memoryAuthClient } from '@/library/auth/memoryAuthClient';
import { memoryDatabase } from '@/library/database/memoryDatabase';

const SLOW_LOADING_MILLISECONDS = 2500;

const switches = {
  isSlow: false,
  isFailing: false,
};

export function readDevelopmentSwitches() {
  return { ...switches };
}

export function setSlowLoading(isSlow: boolean): void {
  switches.isSlow = isSlow;
  const delay = isSlow ? SLOW_LOADING_MILLISECONDS : 0;
  memoryDatabase.setLoadingDelay(delay);
  memoryAuthClient.setResponseDelay(delay);
}

export function setFailing(isFailing: boolean): void {
  switches.isFailing = isFailing;
  memoryDatabase.setFailure(
    isFailing ? new Error('The development panel asked for an error') : null,
  );
}
