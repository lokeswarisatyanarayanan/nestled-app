import { deleteAccountFailure, deleteAccountQuestion, nameToSave } from '../accountWords';

describe('your account', () => {
  it('saves a name only when it is new and not empty', () => {
    expect(nameToSave(' Devika ', 'Dev')).toBe('Devika');
    expect(nameToSave('Dev', 'Dev')).toBeNull();
    expect(nameToSave('   ', 'Dev')).toBeNull();
  });

  it('asks before deleting, and says what happens to the house', () => {
    expect(deleteAccountQuestion('Dev').text).toContain('Dev keeps the house');
    expect(deleteAccountQuestion(null).text).toContain('the house and its code are removed too');
  });

  it('says to sign in again when the server wants a fresh sign in', () => {
    expect(deleteAccountFailure('needsFreshSignIn')).toBe(
      'For safety, sign out, sign in again, then delete your account.',
    );
    expect(deleteAccountFailure('noSignal')).toBe('No signal. Try again when it is back.');
    expect(deleteAccountFailure('other')).toBe('Could not delete your account. Try again.');
  });
});
