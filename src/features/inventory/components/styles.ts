import { Dimensions, StyleSheet } from 'react-native';

import { useTheme } from '@library/design/hooks';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_GAP = 16;
const CARD_WIDTH = (SCREEN_WIDTH - 48 - CARD_GAP) / 2; // 48 = padding on both sides

export function useComponentStyles() {
  const theme = useTheme();

  return {
    inventoryItem: StyleSheet.create({
      container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.medium + 4,
        paddingHorizontal: theme.spacing.xsmall,
      },
      containerWithBorder: {
        // Use spacing instead of hard dividers
        marginBottom: theme.spacing.xsmall,
      },
      iconWrapper: {
        marginRight: theme.spacing.medium,
        opacity: 0.85, // Reduce icon contrast
      },
      icon: {
        width: 36,
        height: 36,
      },
      content: {
        flex: 1,
        marginRight: theme.spacing.medium,
      },
      name: {
        fontWeight: '600',
        color: theme.colors.text.primary,
        fontSize: 15,
        letterSpacing: 0.1,
      },
      meta: {
        fontSize: 11,
        color: theme.colors.text.placeholder,
        marginTop: 3,
        letterSpacing: 0.2,
      },
      // State indicator with halo
      stateWrapper: {
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: theme.spacing.xsmall,
      },
      stateHalo: {
        position: 'absolute',
        width: 20,
        height: 20,
        borderRadius: 10,
        opacity: 0.15,
      },
      stateIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
      },
      stateConfident: {
        backgroundColor: theme.colors.palette.green500,
      },
      stateLow: {
        backgroundColor: theme.colors.palette.warning500,
      },
      stateOut: {
        backgroundColor: theme.colors.palette.neutral400,
      },
    }),

    roomCard: StyleSheet.create({
      container: {
        width: CARD_WIDTH,
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.radius.xlarge,
        paddingVertical: theme.spacing.large + 4,
        paddingHorizontal: theme.spacing.medium,
        alignItems: 'center',
        // Softer shadow
        shadowColor: theme.colors.palette.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
      },
      iconArea: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: theme.colors.palette.pink50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.medium,
      },
      name: {
        fontWeight: '700',
        color: theme.colors.text.primary,
        fontSize: 15,
        marginBottom: theme.spacing.small,
        textAlign: 'center',
      },
      dotsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: theme.spacing.small,
        height: 8,
      },
      dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
      },
      count: {
        fontSize: 11,
        color: theme.colors.text.placeholder,
        textAlign: 'center',
        lineHeight: 14,
      },
    }),

    roomSection: StyleSheet.create({
      container: {
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.radius.xlarge,
        paddingTop: theme.spacing.medium,
        paddingBottom: theme.spacing.small,
        paddingHorizontal: theme.spacing.medium,
        // Softer shadow
        shadowColor: theme.colors.palette.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
      },
      header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.medium,
      },
      headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.small,
      },
      iconWrapper: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: theme.colors.palette.pink50,
        justifyContent: 'center',
        alignItems: 'center',
      },
      title: {
        fontWeight: '700',
        color: theme.colors.text.primary,
        fontSize: 16,
      },
      backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        paddingVertical: theme.spacing.xsmall,
        paddingHorizontal: theme.spacing.small,
      },
      backText: {
        color: theme.colors.button.primary,
        fontWeight: '500',
        fontSize: 13,
      },
      itemsList: {
        // Whitespace is luxury
      },
      emptyState: {
        alignItems: 'center',
        paddingVertical: theme.spacing.xlarge * 2,
      },
      emptyText: {
        color: theme.colors.text.placeholder,
        marginTop: theme.spacing.medium,
      },
    }),

    actionSheet: StyleSheet.create({
      overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        justifyContent: 'flex-end',
      },
      sheet: {
        backgroundColor: theme.colors.background.card,
        borderTopLeftRadius: theme.radius.xlarge,
        borderTopRightRadius: theme.radius.xlarge,
        paddingHorizontal: theme.spacing.large,
        paddingBottom: theme.spacing.xlarge,
      },
      handle: {
        width: 36,
        height: 4,
        backgroundColor: theme.colors.border.default,
        borderRadius: 2,
        alignSelf: 'center',
        marginTop: theme.spacing.medium,
        marginBottom: theme.spacing.large,
      },
      header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.large,
      },
      itemIcon: {
        width: 44,
        height: 44,
        marginRight: theme.spacing.medium,
        opacity: 0.85,
      },
      itemInfo: {
        flex: 1,
      },
      itemName: {
        fontWeight: '600',
        color: theme.colors.text.primary,
        fontSize: 16,
      },
      itemMeta: {
        color: theme.colors.text.placeholder,
        marginTop: 4,
        fontSize: 12,
      },
      section: {
        marginBottom: theme.spacing.large,
      },
      sectionLabel: {
        color: theme.colors.text.muted,
        fontWeight: '500',
        marginBottom: theme.spacing.small,
        fontSize: 12,
        letterSpacing: 0.3,
      },
      optionsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.small,
      },
      optionChip: {
        paddingVertical: theme.spacing.small + 2,
        paddingHorizontal: theme.spacing.medium,
        borderRadius: theme.radius.large,
        backgroundColor: theme.colors.palette.neutral50,
        borderWidth: 1,
        borderColor: theme.colors.palette.neutral100,
      },
      optionChipSelected: {
        backgroundColor: theme.colors.button.primary,
        borderColor: theme.colors.button.primary,
      },
      optionText: {
        color: theme.colors.text.primary,
        fontWeight: '500',
        fontSize: 13,
      },
      optionTextSelected: {
        color: theme.colors.palette.white,
      },
      hideButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.small,
        paddingVertical: theme.spacing.medium,
        borderRadius: theme.radius.large,
        backgroundColor: theme.colors.palette.neutral50,
        marginTop: theme.spacing.small,
      },
      hideText: {
        color: theme.colors.text.muted,
        fontWeight: '500',
        fontSize: 13,
      },
    }),

    theme,
  };
}
