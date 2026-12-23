import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useRouter } from 'expo-router';

import { Screen } from '@/library/design/components/foundation/Screen';
import { TextScalePreview } from '@/library/design/components/foundation/TextScalePreview';
import { ChipPicker } from '@/library/design/components/inputs/ChipPicker';
import { HeaderPill } from '@/library/design/components/navigation/HeaderPill';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { layout } from '@/library/design/theme/constants';

import type { GallerySectionName, GallerySectionProps } from './galleryTypes';
import { BoxesSection } from './sections/BoxesSection';
import { ButtonsSection } from './sections/ButtonsSection';
import { FeedbackSection } from './sections/FeedbackSection';
import { InputsSection } from './sections/InputsSection';
import { KeysSection } from './sections/KeysSection';
import { NavigationSection } from './sections/NavigationSection';
import { RowsSection } from './sections/RowsSection';
import { TextSection } from './sections/TextSection';
import { useGalleryScreen } from './useGalleryScreen';

const SECTIONS: Record<GallerySectionName, React.ComponentType<GallerySectionProps>> = {
  text: TextSection,
  buttons: ButtonsSection,
  keys: KeysSection,
  inputs: InputsSection,
  rows: RowsSection,
  boxes: BoxesSection,
  feedback: FeedbackSection,
  navigation: NavigationSection,
};

export function GalleryScreen() {
  const router = useRouter();
  const { settings, textScale, chipGroups, chooseSetting, controlsAreOpen, toggleControls } =
    useGalleryScreen();
  const Section = SECTIONS[settings.section];

  return (
    <Screen
      surface={settings.surface}
      header={
        <ScreenHeader
          title="Gallery"
          back={{
            label: 'Back',
            onPress: () => (router.canGoBack() ? router.back() : router.replace('/')),
          }}
          accessory={
            <HeaderPill label={controlsAreOpen ? 'Hide' : 'Settings'} onPress={toggleControls} />
          }
        />
      }
    >
      {controlsAreOpen ? <ChipPicker groups={chipGroups} onToggle={chooseSetting} /> : null}
      <View style={styles.section}>
        <TextScalePreview scale={textScale}>
          <Section componentState={settings.componentState} />
        </TextScalePreview>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: layout.gap.nextToEachOther,
  },
});
