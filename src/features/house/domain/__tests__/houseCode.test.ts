import {
  createHouseCode,
  HOUSE_CODE_ALPHABET,
  HOUSE_CODE_LENGTH,
  isWholeHouseCode,
} from '../houseCode';

describe('house codes', () => {
  it('are six characters from the alphabet', () => {
    for (let attempt = 0; attempt < 200; attempt += 1) {
      const code = createHouseCode();

      expect(code).toHaveLength(HOUSE_CODE_LENGTH);
      expect([...code].every(character => HOUSE_CODE_ALPHABET.includes(character))).toBe(true);
    }
  });

  it('never use characters that look alike', () => {
    ['0', 'O', '1', 'I', 'L'].forEach(lookalike => {
      expect(HOUSE_CODE_ALPHABET).not.toContain(lookalike);
    });
  });

  it('reach both ends of the alphabet', () => {
    expect(createHouseCode(() => 0)).toBe('AAAAAA');
    expect(createHouseCode(() => 0.999999)).toBe('999999');
    expect(createHouseCode(() => 1)).toBe('999999');
  });

  it('know a whole code from a partial or mistyped one', () => {
    expect(isWholeHouseCode('TAPE47')).toBe(true);
    expect(isWholeHouseCode('TAPE4')).toBe(false);
    expect(isWholeHouseCode('TAPE40')).toBe(false);
  });
});
