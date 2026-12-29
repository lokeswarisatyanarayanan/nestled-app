import { formatMoney, formatRupeeDigits } from '../formatMoney';

describe('formatMoney', () => {
  it('shows whole rupees without paise', () => {
    expect(formatMoney(4200)).toBe('₹42');
    expect(formatMoney(0)).toBe('₹0');
  });

  it('groups the Indian way', () => {
    expect(formatMoney(100000)).toBe('₹1,000');
    expect(formatMoney(12345600)).toBe('₹1,23,456');
    expect(formatMoney(1234567800)).toBe('₹1,23,45,678');
  });

  it('shows two digits of paise when there are any', () => {
    expect(formatMoney(184050)).toBe('₹1,840.50');
    expect(formatMoney(5)).toBe('₹0.05');
  });

  it('keeps the sign in front of the rupee sign', () => {
    expect(formatMoney(-250000)).toBe('-₹2,500');
  });

  it('refuses amounts that are not whole paise', () => {
    expect(() => formatMoney(10.5)).toThrow('whole paise');
  });

  it('groups digits typed on the keypad', () => {
    expect(formatRupeeDigits(123456)).toBe('1,23,456');
  });
});
