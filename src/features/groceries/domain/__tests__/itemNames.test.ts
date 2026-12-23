import { hasItemName, houseItemId, isSameItemName, withoutRepeatedNames } from '../itemNames';

describe('item names', () => {
  it('gives the same id for the same name typed differently', () => {
    expect(houseItemId('ours', 'Oat Milk')).toBe('ours_oat milk');
    expect(houseItemId('ours', '  oat   milk ')).toBe(houseItemId('ours', 'OAT MILK'));
  });

  it('keeps Tamil and other letters', () => {
    expect(houseItemId('ours', 'பால்')).toBe('ours_பால்');
    expect(houseItemId('ours', ' பால் ')).toBe(houseItemId('ours', 'பால்'));
    expect(houseItemId('ours', 'Crème fraîche')).toBe('ours_crème fraîche');
  });

  it('treats composed and decomposed letters as one name', () => {
    expect(isSameItemName('Cre\u0300me', 'Crème')).toBe(true);
  });

  it('keeps different houses apart', () => {
    expect(houseItemId('ours', 'Milk')).not.toBe(houseItemId('theirs', 'Milk'));
  });

  it('spots a duplicate and drops repeats', () => {
    expect(hasItemName(['Milk', 'Bread'], ' milk')).toBe(true);
    expect(hasItemName(['Milk', 'Bread'], 'Oat milk')).toBe(false);
    expect(withoutRepeatedNames(['Milk', 'milk ', '', 'Bread'])).toEqual(['Milk', 'Bread']);
  });
});
