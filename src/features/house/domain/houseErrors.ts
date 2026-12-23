export type HouseErrorReason = 'codeNotFound' | 'houseFull' | 'alreadyInThisHouse' | 'noFreeCode';

export class HouseError extends Error {
  readonly reason: HouseErrorReason;

  constructor(reason: HouseErrorReason) {
    super(reason);
    this.name = 'HouseError';
    this.reason = reason;
    Object.setPrototypeOf(this, HouseError.prototype);
  }
}

export const HOUSE_ERROR_MESSAGES: Record<HouseErrorReason, string> = {
  codeNotFound: 'No house uses that code. Check it with the person who sent it.',
  houseFull: 'That house already has two people in it. Ask them to check who joined.',
  alreadyInThisHouse: 'You are already in that house.',
  noFreeCode: 'Could not make a code just now. Try again.',
};

export function reasonOf(error: unknown): HouseErrorReason | null {
  return error instanceof HouseError ? error.reason : null;
}
