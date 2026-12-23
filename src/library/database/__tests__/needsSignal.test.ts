import { isNetworkError } from '@/library/error/errorCodes';

import { needsSignal } from '../needsSignal';

describe('needsSignal', () => {
  it('gives the answer when the server answers in time', async () => {
    await expect(needsSignal(Promise.resolve('saved'), 20)).resolves.toBe('saved');
  });

  it('passes on what the server refused', async () => {
    await expect(needsSignal(Promise.reject(new Error('refused')), 20)).rejects.toThrow('refused');
  });

  it('says there is no signal when the server never answers', async () => {
    const neverAnswers = new Promise<void>(() => undefined);

    const failure = await needsSignal(neverAnswers, 5).catch(error => error);

    expect(isNetworkError(failure)).toBe(true);
  });
});
