import { AppError } from '@/library/error/AppError';

export const SIGNAL_WAIT_MILLISECONDS = 10000;

export function needsSignal<Result>(
  work: Promise<Result>,
  waitMilliseconds: number = SIGNAL_WAIT_MILLISECONDS,
): Promise<Result> {
  return new Promise<Result>((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new AppError({ code: 'NETWORK_ERROR', message: 'That needs a signal' })),
      waitMilliseconds,
    );
    work.then(
      result => {
        clearTimeout(timer);
        resolve(result);
      },
      error => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}
