export interface OfferNote {
  text: string;
  isMine: boolean;
}

export interface OfferInput {
  newestNote: OfferNote | null;
  itemNames: string[];
  namesIAmGetting: string[];
  findItemInText: (text: string, names: string[]) => string | null;
}

export function itemToOffer({
  newestNote,
  itemNames,
  namesIAmGetting,
  findItemInText,
}: OfferInput): string | null {
  if (!newestNote || newestNote.isMine) return null;
  const item = findItemInText(newestNote.text, itemNames);
  if (!item) return null;
  const alreadyMine = namesIAmGetting.some(name => name.toLowerCase() === item.toLowerCase());
  return alreadyMine ? null : item;
}

export function offerLabel(item: string): string {
  return `I will get ${item.toLowerCase()}`;
}
