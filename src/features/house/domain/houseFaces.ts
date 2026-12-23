import type { House } from './House';
import type { HouseMember } from './HouseMember';

export type HouseFaceTone = 'needsYou' | 'fine' | 'empty';

export interface HouseFace {
  key: string;
  initial: string;
  tone: HouseFaceTone;
  name: string;
}

const EMPTY_FACE: HouseFace = { key: 'empty', initial: '', tone: 'empty', name: '' };

export function facesForHouse(house: House, members: HouseMember[]): HouseFace[] {
  const creatorFirst = [...members].sort(
    (first, second) =>
      Number(second.userId === house.createdById) - Number(first.userId === house.createdById),
  );
  const faces = creatorFirst.map<HouseFace>(member => ({
    key: member.userId,
    initial: member.initials,
    tone: member.userId === house.createdById ? 'needsYou' : 'fine',
    name: member.name,
  }));

  return faces.length === 1 ? [...faces, EMPTY_FACE] : faces;
}
