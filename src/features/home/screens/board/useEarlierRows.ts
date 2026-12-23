import { useToggleEntryUndoneMutation, type MoneyEntry } from '@/features/money';
import { formatMoney } from '@/library/money/formatMoney';
import { usePeople } from '@/library/session/usePeople';
import { formatDayAndMonth } from '@/library/time/formatTime';

const ROWS_SHOWN = 3;

export interface EarlierRow {
  key: string;
  title: string;
  subtitle: string;
  face: { initial: string; tone: 'needsYou' | 'fine' };
  isUndone: boolean;
  actionLabel: string;
  actionAccessibilityLabel: string;
  onAction: () => void;
}

function whatHappened(title: string): string {
  return title.startsWith('Shop') ? 'finished a shop' : `logged ${title.toLowerCase()}`;
}

export function useEarlierRows(entries: MoneyEntry[]): EarlierRow[] {
  const people = usePeople();
  const toggleUndone = useToggleEntryUndoneMutation();

  return entries.slice(0, ROWS_SHOWN).map(entry => {
    const person = people.personOf(entry.paidById);
    const actionLabel = entry.isUndone ? 'Redo' : 'Undo';

    return {
      key: entry.id,
      title: `${people.youOrNameOf(entry.paidById)} ${whatHappened(entry.title)}`,
      subtitle: `${formatMoney(entry.amountPaise)}, ${formatDayAndMonth(entry.spentAt)}`,
      face: { initial: person?.initial ?? '?', tone: person?.faceTone ?? 'fine' },
      isUndone: entry.isUndone,
      actionLabel,
      actionAccessibilityLabel: `${actionLabel} ${entry.title}`,
      onAction: () => toggleUndone.mutate({ entryId: entry.id, isUndone: !entry.isUndone }),
    };
  });
}
