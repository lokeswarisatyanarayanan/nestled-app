import { budgetChoicesFor, isBudgetChoice } from '../houseBudget';

describe('the monthly budget of a house', () => {
  it('offers four amounts in rupees and ticks the saved one', () => {
    const choices = budgetChoicesFor(800000);

    expect(choices.map(choice => choice.label)).toEqual(['₹5,000', '₹8,000', '₹10,000', '₹15,000']);
    expect(choices.filter(choice => choice.selected).map(choice => choice.key)).toEqual(['800000']);
  });

  it('ticks nothing when the saved amount is not one of the four', () => {
    expect(budgetChoicesFor(123400).some(choice => choice.selected)).toBe(false);
  });

  it('knows which amounts can be saved', () => {
    expect(isBudgetChoice(1500000)).toBe(true);
    expect(isBudgetChoice(1)).toBe(false);
  });
});
