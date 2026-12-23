export type LetterStatus = 'unread' | 'read';

export interface Letter {
  id: string;
  title: string;
  body: string;
  fromMemberId: string;
  fromMemberName: string;
  familyId: string;
  status: LetterStatus;
  createdAt: Date;
  updatedAt: Date;
}
