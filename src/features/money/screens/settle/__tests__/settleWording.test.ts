import { agreeWordingFor, startWordingFor } from '../settleWording';

describe('the words on settle up', () => {
  it('lets the one who is owed ask', () => {
    expect(startWordingFor(false, 'Dev')).toMatchObject({
      boxTitle: 'Dev owes you',
      buttonLabel: 'Ask Dev',
    });
  });

  it('lets the one who owes say it is paid', () => {
    expect(startWordingFor(true, 'Mara')).toMatchObject({
      boxTitle: 'You owe Mara',
      buttonLabel: 'Tell Mara it is paid',
    });
  });

  it('asks the other person the right question', () => {
    expect(agreeWordingFor(true, 'Mara')).toMatchObject({
      boxTitle: 'You owe Mara',
      buttonLabel: 'Yes, agreed',
    });
    expect(agreeWordingFor(false, 'Dev')).toMatchObject({
      boxTitle: 'Dev says this is paid',
      buttonLabel: 'Yes, I have it',
    });
  });
});
