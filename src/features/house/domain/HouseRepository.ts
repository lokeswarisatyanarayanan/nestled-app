import type { HouseMember } from './HouseMember';

export type StopListening = () => void;

export interface HouseRepository {
  subscribeToMembership(
    userId: string,
    onData: (member: HouseMember | null) => void,
    onError: (error: Error) => void,
  ): StopListening;
}
