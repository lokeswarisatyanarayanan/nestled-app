import { formatMoney } from '@/library/money/formatMoney';

export type OwesDirection = 'even' | 'theyOwe' | 'youOwe';

export function homeTitleFor(word: string, name: string): string {
  return `${word}, ${name}`;
}

export function shopperLineFor(shopperName: string | null): string | undefined {
  return shopperName ? `${shopperName} is at the shop` : undefined;
}

export function addFieldLabel(shopperName: string | null): string {
  return shopperName ? `Add before ${shopperName} pays` : 'Add to the list';
}

export function namesLine(names: string[]): string {
  if (names.length < 3) return names.join(' and ');
  return `${names[0]}, ${names[1]} and ${names.length - 2} more`;
}

export interface HomeRowWords {
  title: string;
  subtitle?: string;
  value?: string;
}

export function toGetRowFor(namesNewestFirst: string[]): HomeRowWords {
  const count = namesNewestFirst.length;

  return {
    title: 'To get',
    subtitle: count === 0 ? 'Nothing right now' : namesLine(namesNewestFirst),
    value: count === 0 ? undefined : String(count),
  };
}

interface KitchenGlance {
  outNames: string[];
  lowCount: number;
}

export function kitchenLineFor({ outNames, lowCount }: KitchenGlance): string {
  const out =
    outNames.length === 0
      ? ''
      : `${namesLine(outNames)} ${outNames.length === 1 ? 'is' : 'are'} out`;
  const low = lowCount === 0 ? '' : `${lowCount} low`;

  return [out, low].filter(Boolean).join(', ') || 'All fine';
}

export function owesRowFor(
  direction: OwesDirection,
  amountPaise: number,
  otherName: string,
): HomeRowWords {
  if (direction === 'even' || amountPaise === 0) return { title: 'Nobody owes' };

  return {
    title: direction === 'youOwe' ? `You owe ${otherName}` : `${otherName} owes you`,
    value: formatMoney(amountPaise),
  };
}

export function spentLineFor(totalPaise: number, budgetPaise: number): string {
  if (budgetPaise <= 0) return 'No plan yet';
  return `${formatMoney(totalPaise)} of ${formatMoney(budgetPaise)}`;
}

export type SetupStep = 'month' | 'kitchen';

interface SetupInput {
  hasMonthPlan: boolean;
  kitchenHasItems: boolean;
}

export function setupStepsLeft({ hasMonthPlan, kitchenHasItems }: SetupInput): SetupStep[] {
  const steps: SetupStep[] = [];
  if (!hasMonthPlan) steps.push('month');
  if (!kitchenHasItems) steps.push('kitchen');
  return steps;
}

export const SETUP_ROW_WORDS: Record<SetupStep, { title: string; value: string }> = {
  month: { title: 'Plan the month', value: 'Not set' },
  kitchen: { title: 'Fill the kitchen', value: 'Empty' },
};

interface LastNoteInput {
  note: { text: string; isMine: boolean; authorName: string; ago: string } | null;
  otherName: string | null;
}

export interface LastNoteWords {
  title: string;
  text: string;
  by: string;
  word: 'Reply' | 'Write';
  opensNotes: boolean;
}

export function lastNoteFor({ note, otherName }: LastNoteInput): LastNoteWords {
  if (!note) {
    return {
      title: 'Notes',
      text: 'Leave a note',
      by: `${otherName ?? 'They'} will see it here`,
      word: 'Write',
      opensNotes: false,
    };
  }

  return {
    title: 'Last note',
    text: note.text,
    by: `${note.isMine ? 'You' : note.authorName}, ${note.ago}`,
    word: note.isMine ? 'Write' : 'Reply',
    opensNotes: true,
  };
}

export type BoardSection = 'settle' | 'solo' | 'add' | 'note' | 'setup' | 'shopping' | 'money';

export interface BoardLayoutInput {
  isAlone: boolean;
  settleIsWaiting: boolean;
  hasSetupLeft: boolean;
}

export function boardSections({
  isAlone,
  settleIsWaiting,
  hasSetupLeft,
}: BoardLayoutInput): BoardSection[] {
  const needsAnAnswer: BoardSection[] = [];
  if (settleIsWaiting) needsAnAnswer.push('settle');
  if (isAlone) needsAnAnswer.push('solo');
  const setup: BoardSection[] = hasSetupLeft ? ['setup'] : [];

  return [...needsAnAnswer, 'add', 'note', ...setup, 'shopping', 'money'];
}

interface SettleToAnswerInput {
  askerName: string;
  askerOwes: boolean;
  amount: string;
}

export function settleToAnswerTitle({ askerName, askerOwes, amount }: SettleToAnswerInput): string {
  return askerOwes
    ? `${askerName} says ${amount} is paid`
    : `${askerName} asked to settle ${amount}`;
}
