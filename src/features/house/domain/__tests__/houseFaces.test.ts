import type { House } from '../House';
import { facesForHouse } from '../houseFaces';
import type { HouseMember } from '../HouseMember';

const HOUSE: House = {
  familyId: 'ours',
  name: 'Ours',
  code: 'TAPE47',
  memberIds: ['mara', 'dev'],
  monthlyBudgetPaise: 800000,
  createdById: 'mara',
};

const MARA: HouseMember = {
  userId: 'mara',
  familyId: 'ours',
  name: 'Mara',
  initials: 'M',
  color: '#7E1F24',
};

const DEV: HouseMember = { ...MARA, userId: 'dev', name: 'Dev', initials: 'D', color: '#1F2B31' };

describe('facesForHouse', () => {
  it('puts the person who made the house first', () => {
    const faces = facesForHouse(HOUSE, [DEV, MARA]);

    expect(faces.map(face => face.initial)).toEqual(['M', 'D']);
    expect(faces.map(face => face.tone)).toEqual(['needsYou', 'fine']);
  });

  it('leaves an empty place while one person is alone', () => {
    const faces = facesForHouse(HOUSE, [MARA]);

    expect(faces.map(face => face.tone)).toEqual(['needsYou', 'empty']);
  });
});
