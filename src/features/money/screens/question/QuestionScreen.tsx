import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Screen } from '@/library/design/components/foundation/Screen';
import { Stack } from '@/library/design/components/foundation/Stack';
import { NestledTextInput } from '@/library/design/components/inputs/NestledTextInput';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useQuestionScreen } from './useQuestionScreen';
import { Paragraph } from '../../components/Paragraph';

export function QuestionScreen() {
  const question = useQuestionScreen();

  if (question.isMissing) {
    return (
      <Screen
        header={
          <ScreenHeader
            title="That line is gone"
            back={{ label: 'Back', onPress: question.goBack }}
          />
        }
      >
        <Paragraph text="It may have been taken back by one of you." />
      </Screen>
    );
  }

  return (
    <Screen
      header={
        <ScreenHeader
          title={question.title}
          subtitle={question.subtitle}
          back={{ label: 'Back', onPress: question.goBack }}
        />
      }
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
    </Screen>
  );
}
