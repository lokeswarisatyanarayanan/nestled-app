export interface House {
  familyId: string;
  name: string;
  code: string;
  memberIds: string[];
  monthlyBudgetPaise: number;
  createdById: string;
}

export const MAXIMUM_HOUSE_MEMBERS = 2;

export function isFullHouse(house: Pick<House, 'memberIds'>): boolean {
  return house.memberIds.length >= MAXIMUM_HOUSE_MEMBERS;
}

export function isAloneIn(house: Pick<House, 'memberIds'>, userId: string): boolean {
  return house.memberIds.length === 1 && house.memberIds[0] === userId;
}
