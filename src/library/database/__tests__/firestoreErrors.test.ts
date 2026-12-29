import { isNetworkError, isPermissionDenied } from '@/library/error/errorCodes';

import { toDatabaseError } from '../firestoreErrors';

describe('toDatabaseError', () => {
  it('knows when the rules said no', () => {
    const error = toDatabaseError({ code: 'firestore/permission-denied', message: 'no' });

    expect(isPermissionDenied(error)).toBe(true);
    expect(error.context).toEqual({ firestoreCode: 'firestore/permission-denied' });
  });

  it('knows when there is no signal', () => {
    expect(isNetworkError(toDatabaseError({ code: 'firestore/unavailable' }))).toBe(true);
  });

  it('keeps anything else as an unknown error with its message', () => {
    const error = toDatabaseError(new Error('something odd'));

    expect(error.code).toBe('UNKNOWN_ERROR');
    expect(error.message).toBe('something odd');
  });
});
