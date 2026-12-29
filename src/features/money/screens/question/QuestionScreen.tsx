import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { Stack } from '@/library/design/components/foundation/Stack';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';

import { YourBill } from './components/YourBill';
import { useQuestionScreen } from './useQuestionScreen';
import { Paragraph } from '../../components/Paragraph';

export function QuestionScreen() {
  const question = useQuestionScreen();

  if (question.isMissing) {
    return (
      <Sheet title="That line is gone" leaveWord="Back" onLeave={question.goBack}>
        <Paragraph text="It may have been taken back by one of you." />
      </Sheet>
    );
  }

  if (question.entry && question.isMine) return <YourBill entry={question.entry} />;

  return (
    <Sheet
      title={question.title}
      subtitle={question.subtitle}
      onLeave={question.goBack}
      hasTyped={question.comment.trim() !== ''}
      mainButton={<NestledButton label={question.sendLabel} onPress={question.send} />}
    >
      {question.questionBefore ? (
        <MessageBox title="Already asked" text={question.questionBefore} tone="needsYouOutline" />
      ) : null}
      <Stack>
        <NestledTextInput
          label="Something look off?"
          value={question.comment}
          onChangeText={question.setComment}
          placeholder="Say what looks wrong"
          errorMessage={question.commentError}
          maxLength={80}
        />
        <Paragraph text={question.paragraph} />
      </Stack>
    </Sheet>
  );
}
