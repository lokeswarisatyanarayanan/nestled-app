import { changeBillDraft, startBillDraft, useBillDraftStore } from '../billDraftStore';

describe('the bill being typed', () => {
  it('starts with half each chosen and nothing typed', () => {
    startBillDraft();

    expect(useBillDraftStore.getState()).toMatchObject({ choice: 'half', title: '', typed: '' });
  });

  it('starts from last month’s bill when one is picked', () => {
    startBillDraft({ title: 'Internet', typed: '840' });

    expect(useBillDraftStore.getState()).toMatchObject({
      title: 'Internet',
      typed: '840',
      choice: 'half',
    });
  });

  it('forgets everything when a new bill is started, so Cancel puts it all back', () => {
    startBillDraft({ title: 'Internet', typed: '840' });
    changeBillDraft({ choice: 'allMine', part: 'Bills' });

    startBillDraft();

    expect(useBillDraftStore.getState()).toMatchObject({
      title: '',
      typed: '',
      choice: 'half',
      part: null,
    });
  });
});
