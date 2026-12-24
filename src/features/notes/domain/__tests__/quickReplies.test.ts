import { quickRepliesFor } from '../quickReplies';

describe('quick replies', () => {
  it('offers three one tap replies to their note', () => {
    expect(
      quickRepliesFor({ newestIsTheirs: true, offerLabel: null }).map(reply => reply.text),
    ).toEqual(['On it', 'Thank you', 'Love you']);
  });

  it('offers to get the thing they named, and a thank you', () => {
    expect(quickRepliesFor({ newestIsTheirs: true, offerLabel: 'I will get coffee' })).toEqual([
      { text: 'I will get coffee', isOffer: true },
      { text: 'Thank you', isOffer: false },
    ]);
  });

  it('offers nothing under your own note or no note', () => {
    expect(quickRepliesFor({ newestIsTheirs: false, offerLabel: null })).toEqual([]);
    expect(quickRepliesFor({ newestIsTheirs: false, offerLabel: 'I will get coffee' })).toEqual([]);
  });
});
