import { countNews, fromOtherPerson, type Activity } from '../activity';

function activity(id: string, actorId: string, time: number): Activity {
  return { id, kind: 'note', actorId, text: 'left a note', detail: '', createdAt: new Date(time) };
}

const activities = [
  activity('a', 'dev', 100),
  activity('b', 'mara', 200),
  activity('c', 'dev', 300),
];

describe('activity', () => {
  it('keeps only the other person, newest first', () => {
    expect(fromOtherPerson(activities, 'mara').map(item => item.id)).toEqual(['c', 'a']);
  });

  it('counts what arrived after the last look', () => {
    expect(countNews(activities, 'mara', 0)).toBe(2);
    expect(countNews(activities, 'mara', 100)).toBe(1);
    expect(countNews(activities, 'mara', 300)).toBe(0);
  });
});
