import { buildAddSuggestions, oftenBoughtNames } from '../addSuggestions';

const MASTER = ['Milk', 'Maggi', 'Mango Pickle', 'Garam Masala', 'Coffee', 'Cat Food', 'Curd'];
const MANY = ['Tea', 'Toor Dal', 'Tomato', 'Toothpaste', 'Toilet Paper', 'Toast', 'Tofu'];

describe('buildAddSuggestions', () => {
  it('shows nothing until something is typed', () => {
    expect(buildAddSuggestions({ query: '  ', masterNames: MASTER, listNames: [] })).toEqual({
      matches: [],
      nameToAdd: null,
    });
  });

  it('matches the start of any word, first words first, then offers what was typed', () => {
    const result = buildAddSuggestions({ query: 'ma', masterNames: MASTER, listNames: [] });

    expect(result.matches.map(match => match.name)).toEqual([
      'Maggi',
      'Mango Pickle',
      'Garam Masala',
    ]);
    expect(result.nameToAdd).toBe('Ma');
  });

  it('shows five matches at most', () => {
    const result = buildAddSuggestions({ query: 'to', masterNames: MANY, listNames: [] });

    expect(result.matches).toHaveLength(5);
  });

  it('falls back to matching inside a word', () => {
    const result = buildAddSuggestions({ query: 'ffe', masterNames: MASTER, listNames: [] });

    expect(result.matches.map(match => match.name)).toEqual(['Coffee']);
  });

  it('says when a match is already on the list, so it is not added twice', () => {
    const result = buildAddSuggestions({
      query: 'milk',
      masterNames: MASTER,
      listNames: [' MILK'],
    });

    expect(result.matches).toEqual([{ name: 'Milk', isOnList: true }]);
    expect(result.nameToAdd).toBeNull();
  });

  it('offers something new with a capital letter, and keeps Tamil as typed', () => {
    expect(
      buildAddSuggestions({ query: ' birthday  candles ', masterNames: MASTER, listNames: [] })
        .nameToAdd,
    ).toBe('Birthday candles');
    expect(
      buildAddSuggestions({ query: 'பால்', masterNames: MASTER, listNames: [] }).nameToAdd,
    ).toBe('பால்');
  });
});

describe('oftenBoughtNames', () => {
  it('leaves out what is on the list and stops at five', () => {
    expect(oftenBoughtNames([...MASTER], ['milk', 'Coffee'])).toEqual([
      'Maggi',
      'Mango Pickle',
      'Garam Masala',
      'Cat Food',
      'Curd',
    ]);
  });
});
