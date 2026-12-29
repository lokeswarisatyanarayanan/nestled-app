export const HOUSE_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export const HOUSE_CODE_LENGTH = 6;

export type RandomNumber = () => number;

export function createHouseCode(random: RandomNumber = Math.random): string {
  let code = '';
  for (let index = 0; index < HOUSE_CODE_LENGTH; index += 1) {
    const position = Math.min(
      HOUSE_CODE_ALPHABET.length - 1,
      Math.floor(random() * HOUSE_CODE_ALPHABET.length),
    );
    code += HOUSE_CODE_ALPHABET.charAt(position);
  }
  return code;
}

export function isWholeHouseCode(code: string): boolean {
  return (
    code.length === HOUSE_CODE_LENGTH &&
    [...code].every(character => HOUSE_CODE_ALPHABET.includes(character))
  );
}
