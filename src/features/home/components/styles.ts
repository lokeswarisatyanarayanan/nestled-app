import { StyleSheet } from 'react-native';

import { useTheme } from '@library/design/hooks';
import { layout } from '@library/design/theme';

const CARD_SIZE = layout.card.getWidth(layout.sidebar.width, layout.grid.columns, layout.grid.gap);

export function useComponentStyles() {
  const theme = useTheme();

  return {
    sidebar: StyleSheet.create({
      container: {
        width: layout.sidebar.width,
        alignItems: 'center',
        borderRightWidth: layout.border.thin,
        backgroundColor: theme.colors.background.sidebar,
        borderRightColor: theme.colors.border.default,
      },
      categoryWrapper: {
        alignItems: 'center',
        marginBottom: theme.spacing.large,
      },
      iconCircle: {
        padding: theme.spacing.large,
        borderRadius: theme.radius.pill,
        marginBottom: theme.spacing.xsmall,
      },
      iconCircleSelected: {
        backgroundColor: theme.colors.palette.white,
        borderWidth: layout.border.medium,
        borderColor: theme.colors.palette.pink300,
      },
      iconCircleUnselected: {
        backgroundColor: theme.colors.palette.pink200,
        borderWidth: 0,
        borderColor: theme.colors.palette.transparent,
      },
      categoryEmoji: {
        fontSize: layout.icon.medium,
        lineHeight: layout.icon.medium * 1.25,
        textAlign: 'center',
      },
      categoryTextSelected: {
        color: theme.colors.text.primary,
        fontWeight: '600',
        textAlign: 'center',
      },
      categoryTextUnselected: {
        color: theme.colors.text.muted,
        fontWeight: '400',
        textAlign: 'center',
      },
    }),
    card: StyleSheet.create({
      wrapper: {
        width: CARD_SIZE,
        marginBottom: theme.spacing.medium,
      },
      cardShadow: {
        borderRadius: theme.radius.large,
        shadowColor: theme.colors.palette.black,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
        elevation: 4,
      },
      container: {
        height: CARD_SIZE * layout.card.heightRatio,
        borderRadius: theme.radius.large,
        padding: theme.spacing.medium,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        backgroundColor: theme.colors.background.card,
      },
      icon: {
        width: layout.card.iconSize,
        height: layout.card.iconSize,
        marginBottom: theme.spacing.xsmall,
      },
      name: {
        textAlign: 'center',
        fontWeight: '600',
        color: theme.colors.text.primary,
      },
      highlightedPart: {
        color: theme.colors.text.muted,
        fontWeight: '700',
      },
      addButton: {
        position: 'absolute',
        top: theme.spacing.small,
        right: theme.spacing.small,
      },
      collapsedBadge: {
        position: 'absolute',
        top: theme.spacing.small,
        right: theme.spacing.small,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.button.primary,
        paddingHorizontal: theme.spacing.xsmall,
        paddingVertical: theme.spacing.xxsmall,
        borderRadius: theme.radius.medium,
        gap: theme.spacing.xxsmall,
      },
      collapsedBadgeText: {
        color: theme.colors.palette.white,
        fontWeight: '700',
        fontSize: 10,
      },
      expandedControls: {
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
      },
      quantityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.medium,
        paddingTop: theme.spacing.small,
      },
      quantityBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.button.primary,
        paddingHorizontal: theme.spacing.xsmall,
        paddingVertical: theme.spacing.xxsmall,
        borderRadius: theme.radius.medium,
      },
      quantityText: {
        color: theme.colors.palette.white,
        fontWeight: '700',
      },
      cartIcon: {
        marginRight: theme.spacing.xxsmall,
      },
      quantityButton: {
        padding: theme.spacing.xsmall,
        backgroundColor: theme.colors.palette.pink100,
        borderRadius: theme.radius.medium,
      },
      fact: {
        marginTop: theme.spacing.small,
        paddingHorizontal: theme.spacing.small,
        textAlign: 'center',
        lineHeight: layout.line.caption,
        color: theme.colors.text.muted,
      },
      dottedLine: {
        marginTop: theme.spacing.large,
        marginHorizontal: theme.spacing.large,
      },
    }),
    theme,
  };
}
