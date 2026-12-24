import React from 'react';

import { useRouter } from 'expo-router';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Page } from '@/library/design/components/foundation/Page';
import { Section } from '@/library/design/components/foundation/Section';
import { TextScalePreview } from '@/library/design/components/foundation/TextScalePreview';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { TabBar } from '@/library/design/components/navigation/TabBar';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useSampleScreen } from './useSampleScreen';

const doNothing = () => undefined;

export function SampleScreen() {
  const router = useRouter();
  const { surface, textScale, showsTabs, showsMainButton, tabItems, itemNames } = useSampleScreen();

  return (
    <TextScalePreview scale={textScale}>
      <Page
        surface={surface}
        header={
          <ScreenHeader
            title="to get"
            titleSize={showsTabs ? 'tab' : 'inner'}
            count={String(itemNames.length)}
            back={
              showsTabs
                ? undefined
                : {
                    label: 'Back',
                    onPress: () => (router.canGoBack() ? router.back() : router.replace('/')),
                  }
            }
          />
        }
        mainButton={
          showsMainButton ? <NestledButton label="Start shopping" onPress={doNothing} /> : undefined
        }
        tabs={showsTabs ? <TabBar items={tabItems} /> : undefined}
      >
        <MessageBox
          tone="goodToKnow"
          title="No signal"
          text="Keep going. It is saved on this phone."
        />
        <Section>
          {itemNames.map((name, index) => (
            <ListRow
              key={name}
              title={name}
              subtitle={index % 3 === 0 ? 'Out at home' : 'Dev added'}
              subtitleTone={index % 3 === 0 ? 'needsYou' : 'muted'}
              value={index % 4 === 0 ? '2' : undefined}
              showsMore
              onPress={doNothing}
            />
          ))}
        </Section>
      </Page>
    </TextScalePreview>
  );
}
