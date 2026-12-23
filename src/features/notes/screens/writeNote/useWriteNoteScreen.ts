import { useState } from 'react';

import { useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

import { lettersLeftLine } from '../../domain/note';
import { NOTE_ROUTES } from '../../domain/noteRoutes';
import { usePostNoteMutation } from '../../query/useNoteMutations';

export function useWriteNoteScreen() {
  const router = useRouter();
  const [draft, setDraft] = useState('');
  const postNote = usePostNoteMutation();

  const goBackToWhereItStarted = () =>
    router.canGoBack() ? router.back() : router.replace(NOTE_ROUTES.notes);

  return {
    draft,
    setDraft,
    lettersLeft: lettersLeftLine(draft),
    cancel: goBackToWhereItStarted,
    post: () => {
      if (draft.trim() === '') {
        haptics.warning();
        showToast.error({ title: 'Write something first', footerButtons: 1 });
        return;
      }
      postNote.mutate(draft);
      haptics.success();
      sounds.tape();
      goBackToWhereItStarted();
    },
  };
}
