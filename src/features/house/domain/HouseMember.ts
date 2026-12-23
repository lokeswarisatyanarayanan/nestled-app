import type { House } from './House';
import { CREATOR_COLOR, initialsOf, JOINER_COLOR, type HousePerson } from './housePerson';

export interface HouseMember {
  userId: string;
  familyId: string;
  name: string;
  initials: string;
  color: string;
}

export function houseMemberFor(
  person: HousePerson,
  house: Pick<House, 'familyId' | 'createdById'>,
): HouseMember {
  return {
    userId: person.userId,
    familyId: house.familyId,
    name: person.name,
    initials: initialsOf(person.name),
    color: person.userId === house.createdById ? CREATOR_COLOR : JOINER_COLOR,
  };
}
