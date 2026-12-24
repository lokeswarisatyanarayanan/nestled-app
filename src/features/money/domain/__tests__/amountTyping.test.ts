import { displayTypedAmount, paiseFromTyped, typeAmountKey, typedFromText } from '../amountTyping';

describe('typing an amount on the keypad', () => {
  it('adds digits and deletes the last one', () => {
    expect(typeAmountKey('124', '0')).toBe('1240');
    expect(typeAmountKey('1240', 'delete')).toBe('124');
  });

  it('takes one point and two digits after it', () => {
    expect(typeAmountKey('12.', '.')).toBe('12.');
    expect(typeAmountKey('12.50', '7')).toBe('12.50');
  });

  it('stops at seven characters', () => {
    expect(typeAmountKey('1234567', '8')).toBe('1234567');
  });

  it('turns what was typed into whole paise', () => {
    expect(paiseFromTyped('1499')).toBe(149900);
    expect(paiseFromTyped('12.5')).toBe(1250);
    expect(paiseFromTyped('')).toBe(0);
    expect(paiseFromTyped('.')).toBe(0);
  });

  it('shows rupees with Indian grouping while typing', () => {
    expect(displayTypedAmount('')).toBe('');
    expect(displayTypedAmount('123456')).toBe('₹1,23,456');
    expect(displayTypedAmount('1240.5')).toBe('₹1,240.5');
  });
});

describe('typing an amount into a field', () => {
  it('keeps only digits, one point and two decimals', () => {
    expect(typedFromText('₹1,240')).toBe('1240');
    expect(typedFromText('₹486.505')).toBe('486.50');
    expect(typedFromText('4.8.6')).toBe('4.86');
    expect(typedFromText('abc')).toBe('');
  });
});
