import { hasJustSignedIn } from '../useGoesInOnceSignedIn';

describe('going in once signed in', () => {
  it('stays while signed out', () => {
    expect(hasJustSignedIn(true, 'signedOut')).toBe(false);
  });

  it('goes in as soon as the account arrives, however late', () => {
    expect(hasJustSignedIn(true, 'loading')).toBe(true);
    expect(hasJustSignedIn(true, 'ready')).toBe(true);
    expect(hasJustSignedIn(true, 'withoutHouse')).toBe(true);
    expect(hasJustSignedIn(true, 'couldNotOpen')).toBe(true);
  });

  it('does not bounce someone who is still being signed out', () => {
    expect(hasJustSignedIn(false, 'ready')).toBe(false);
  });
});
