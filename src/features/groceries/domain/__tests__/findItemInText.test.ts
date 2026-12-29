import { findItemInText } from '../findItemInText';

const NAMES = ['Coffee beans', 'Oat milk', 'Dish soap', 'பால்'];

describe('findItemInText', () => {
  it('finds an item by the first word of its name', () => {
    expect(findItemInText('Finished the coffee, sorry.', NAMES)).toBe('Coffee beans');
    expect(findItemInText('we need DISH tablets', NAMES)).toBe('Dish soap');
  });

  it('only matches whole words', () => {
    expect(findItemInText('The dishwasher is broken', NAMES)).toBeNull();
    expect(findItemInText('', NAMES)).toBeNull();
  });

  it('works for names that are not English', () => {
    expect(findItemInText('பால் தீர்ந்துவிட்டது', NAMES)).toBe('பால்');
  });
});
