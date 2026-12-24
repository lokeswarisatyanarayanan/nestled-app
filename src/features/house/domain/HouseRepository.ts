import type { House } from './House';
import type { HouseInvitation } from './HouseInvitation';
import type { HouseMember } from './HouseMember';
import type { HousePerson } from './housePerson';

export type StopListening = () => void;

export interface NewHouse {
  name: string;
  person: HousePerson;
}

export interface JoinRequest {
  code: string;
  person: HousePerson;
}

export interface HouseRepository {
  subscribeToMembership(
    userId: string,
    onData: (member: HouseMember | null) => void,
    onError: (error: Error) => void,
  ): StopListening;
  subscribeToHouse(
    familyId: string,
    onData: (house: House | null) => void,
    onError: (error: Error) => void,
  ): StopListening;
  subscribeToMembers(
    familyId: string,
    onData: (members: HouseMember[]) => void,
    onError: (error: Error) => void,
  ): StopListening;
  subscribeToSignedInPerson(
    onData: (person: HousePerson | null) => void,
    onError: (error: Error) => void,
  ): StopListening;
  createHouse(newHouse: NewHouse): Promise<House>;
  findInvitation(code: string, userId: string): Promise<HouseInvitation>;
  joinHouse(request: JoinRequest): Promise<House>;
  comeBackIn(request: JoinRequest): Promise<House>;
  makeNewCode(house: House): Promise<string>;
  renameHouse(house: House, name: string): Promise<void>;
  leaveHouse(house: House, userId: string): Promise<void>;
  signOut(): Promise<void>;
  signedInEmail(): string;
  changeMyName(userId: string, name: string, isInAHouse: boolean): Promise<void>;
  sendPasswordLink(): Promise<void>;
  deleteMyAccount(house: House | null, userId: string): Promise<void>;
}
