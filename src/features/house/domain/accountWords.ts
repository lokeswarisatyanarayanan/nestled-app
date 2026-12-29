export const LONGEST_NAME = 24;

export function nameToSave(typed: string, savedName: string): string | null {
  const name = typed.trim();
  if (name === '' || name === savedName) return null;
  return name.slice(0, LONGEST_NAME);
}

export function deleteAccountQuestion(otherName: string | null): { title: string; text: string } {
  return {
    title: 'Delete your account?',
    text: otherName
      ? `${otherName} keeps the house, the list and the money log. You cannot sign in again with this account.`
      : 'You are the only one here, so the house and its code are removed too. You cannot sign in again with this account.',
  };
}

export type DeleteFailure = 'needsFreshSignIn' | 'noSignal' | 'other';

export function deleteAccountFailure(failure: DeleteFailure): string {
  if (failure === 'needsFreshSignIn') {
    return 'For safety, sign out, sign in again, then delete your account.';
  }
  if (failure === 'noSignal') return 'No signal. Try again when it is back.';
  return 'Could not delete your account. Try again.';
}
