import type { KitchenItem } from '../KitchenItem';
import { kitchenSections, levelRowLabel, levelsById, nextLevel } from '../kitchenSections';
import type { Level } from '../Level';

function kitchenItem(name: string, level: Level): KitchenItem {
  return {
    id: name,
    name,
    category: null,
    level,
    lastBoughtAt: null,
    updatedById: null,
    updatedAt: null,
  };
}

const names = (items: KitchenItem[]) => items.map(item => item.name);

describe('the kitchen', () => {
  it('moves one tap at a time: fine, low, out, fine', () => {
    expect(nextLevel('plenty')).toBe('low');
    expect(nextLevel('low')).toBe('out');
    expect(nextLevel('out')).toBe('plenty');
  });

  it('splits into running out, with out first, and fine', () => {
    const items = [
      kitchenItem('Bread', 'low'),
      kitchenItem('Coffee', 'out'),
      kitchenItem('Milk', 'plenty'),
    ];
    const sections = kitchenSections(items, null);

    expect(names(sections.runningOut)).toEqual(['Coffee', 'Bread']);
    expect(names(sections.fine)).toEqual(['Milk']);
  });

  it('holds every row still while you tap, until you leave and come back', () => {
    const before = [
      kitchenItem('Bread', 'low'),
      kitchenItem('Coffee', 'out'),
      kitchenItem('Milk', 'plenty'),
    ];
    const held = levelsById(before);
    const after = [
      kitchenItem('Bread', 'plenty'),
      kitchenItem('Coffee', 'low'),
      kitchenItem('Milk', 'out'),
    ];

    const whileHere = kitchenSections(after, held);
    expect(names(whileHere.runningOut)).toEqual(['Coffee', 'Bread']);
    expect(names(whileHere.fine)).toEqual(['Milk']);

    const afterComingBack = kitchenSections(after, null);
    expect(names(afterComingBack.runningOut)).toEqual(['Milk', 'Coffee']);
    expect(names(afterComingBack.fine)).toEqual(['Bread']);
  });

  it('places something added while you are here by its own level', () => {
    const held = levelsById([kitchenItem('Milk', 'plenty')]);
    const sections = kitchenSections(
      [kitchenItem('Milk', 'plenty'), kitchenItem('Tea', 'plenty')],
      held,
    );

    expect(names(sections.fine)).toEqual(['Milk', 'Tea']);
  });

  it('says the level and that a tap changes it', () => {
    expect(levelRowLabel('Milk', 'plenty')).toBe('Milk, fine. Tap to change');
    expect(levelRowLabel('Coffee', 'out')).toBe('Coffee, out. Tap to change');
  });
});
