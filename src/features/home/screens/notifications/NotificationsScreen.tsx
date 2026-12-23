import React from 'react';
import { StyleSheet } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';
import { surfaceColors } from '@/library/design/theme/colors';
import { spacing } from '@/library/design/theme/spacing';

import { useNotificationsScreen } from './useNotificationsScreen';

const LOADING_SHAPES = [
  { width: '100%' as const, height: 76, borderRadius: 8 },
  { width: '100%' as const, height: 76, borderRadius: 8 },
  { width: '100%' as const, height: 76, borderRadius: 8 },
];

function NotificationsContent({ screen }: { screen: ReturnType<typeof useNotificationsScreen> }) {
  if (screen.hasFailed) {
    return (
      <>
        <ErrorNote text="We could not load what you missed" />
        <NestledButton label="Try again" variant="outlined" onPress={screen.tryAgain} />
      </>
    );
  }

  if (screen.isLoading) {
    return <ChromeSkeletonList shapes={LOADING_SHAPES} />;
  }

  return (
    <>
      {screen.rows.map(row => (
        <ListRow
          key={row.key}
          title={row.title}
          subtitle={row.subtitle}
          face={row.face}
          size="tall"
          showsMore
          onPress={row.onPress}
        />
      ))}
      <NestledText variant="note" color={surfaceColors.paper.muted} style={styles.paragraph}>
        {screen.rows.length === 0
          ? 'Nothing new. You only hear about three things: a note, something being handled, and money moving.'
          : 'You only hear about three things: a note, something being handled, and money moving.'}
      </NestledText>
    </>
  );
}

export function NotificationsScreen() {
  const screen = useNotificationsScreen();

  return (
    <Screen
      header={
        <ScreenHeader title="What you missed" back={{ label: 'Home', onPress: screen.goBack }} />
      }
    >
      <NotificationsContent screen={screen} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
});
