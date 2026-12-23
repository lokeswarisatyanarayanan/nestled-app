export const MINIMUM_PASSWORD_LENGTH = 8;

const FINISHED_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isFinishedEmail(email: string): boolean {
  return FINISHED_EMAIL.test(email.trim());
}

export function isLongEnoughPassword(password: string): boolean {
  return password.length >= MINIMUM_PASSWORD_LENGTH;
}
