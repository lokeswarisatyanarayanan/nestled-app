import type { SessionPerson } from './SessionProvider';
import { useCurrentSession } from './useCurrentSession';

const NAME_BEFORE_THEY_JOIN = 'the other person';

export interface People {
  me: SessionPerson;
  other: SessionPerson | null;
  otherName: string;
  isMe: (userId: string | null | undefined) => boolean;
  personOf: (userId: string | null | undefined) => SessionPerson | null;
  nameOf: (userId: string | null | undefined) => string;
  youOrNameOf: (userId: string | null | undefined) => string;
}

export function usePeople(): People {
  const { me, other } = useCurrentSession();

  const personOf = (userId: string | null | undefined) => {
    if (userId === me.userId) return me;
    if (other && userId === other.userId) return other;
    return null;
  };

  const nameOf = (userId: string | null | undefined) => personOf(userId)?.name ?? 'Someone';

  return {
    me,
    other,
    otherName: other?.name ?? NAME_BEFORE_THEY_JOIN,
    isMe: userId => userId === me.userId,
    personOf,
    nameOf,
    youOrNameOf: userId => (userId === me.userId ? 'You' : nameOf(userId)),
  };
}
