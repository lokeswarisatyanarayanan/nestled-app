import type { ListItem } from './ListItem';

export interface ItemDetailChanges {
  quantity?: number;
  memo?: string;
}

interface ItemDetailDraft {
  quantity: number;
  memo: string;
}

export function changedItemDetails(
  item: Pick<ListItem, 'quantity' | 'memo'>,
  draft: ItemDetailDraft,
): ItemDetailChanges | null {
  const changes: ItemDetailChanges = {};
  const memo = draft.memo.trim();

  if (draft.quantity !== item.quantity) changes.quantity = draft.quantity;
  if (memo !== (item.memo ?? '')) changes.memo = memo;

  return Object.keys(changes).length > 0 ? changes : null;
}
