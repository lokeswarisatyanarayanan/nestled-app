import { useRouter } from 'expo-router';

import type { Choice } from '@/library/design/components/inputs/ChoiceList';
import { usePeople } from '@/library/session/usePeople';

import { halfEachLine, settledSplitChoice } from '../../domain/billDraft';
import type { SplitChoice } from '../../domain/split';
import { changeBillDraft, useBillDraftStore } from '../../state/billDraftStore';

export function useSplitScreen() {
  const router = useRouter();
  const people = usePeople();
  const draft = useBillDraftStore();

  const choices: Choice[] = [
    { key: 'half', title: 'Half each', subtitle: halfEachLine(draft.typed, people.otherName) },
    { key: 'allMine', title: 'All mine', subtitle: 'Nobody owes anything for it' },
    { key: 'another', title: 'Another amount', subtitle: `Type what ${people.otherName} owes` },
  ];

  return {
    choices,
    choice: draft.choice,
    chooseSplit: (key: string) => changeBillDraft({ choice: key as SplitChoice }),
    showsAnotherAmount: draft.choice === 'another',
    anotherAmountLabel: `${people.otherName} owes, in rupees`,
    anotherAmount: draft.anotherAmount,
    setAnotherAmount: (text: string) =>
      changeBillDraft({ anotherAmount: text.replace(/[^\d.]/g, '') }),
    done: () => {
      changeBillDraft({ choice: settledSplitChoice(draft) });
      router.back();
    },
  };
}
