export const PLAIN_REPLIES = ['On it', 'Thank you', 'Love you'];
export const REPLY_BESIDE_AN_OFFER = 'Thank you';

interface QuickRepliesInput {
  newestIsTheirs: boolean;
  offerLabel: string | null;
}

export interface QuickReply {
  text: string;
  isOffer: boolean;
}

export function quickRepliesFor({ newestIsTheirs, offerLabel }: QuickRepliesInput): QuickReply[] {
  if (!newestIsTheirs) return [];
  if (offerLabel) {
    return [
      { text: offerLabel, isOffer: true },
      { text: REPLY_BESIDE_AN_OFFER, isOffer: false },
    ];
  }
  return PLAIN_REPLIES.map(text => ({ text, isOffer: false }));
}
