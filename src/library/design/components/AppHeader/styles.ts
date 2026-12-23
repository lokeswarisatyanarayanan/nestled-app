import { StyleSheet } from 'react-native';

import { useTheme } from '@library/design/hooks';

export function useHeaderStyles() {
  const theme = useTheme();

  return {
    styles: StyleSheet.create({
      container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: theme.spacing.large,
        paddingTop: theme.spacing.small,
        paddingBottom: theme.spacing.medium,
        marginBottom: theme.spacing.medium,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border.default,
      },
      leftSection: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.small,
      },
      title: {
        fontWeight: '600',
        color: theme.colors.text.primary,
        fontSize: 18,
      },
      divider: {
        width: 1.5,
        height: 18,
        backgroundColor: theme.colors.border.default,
        marginHorizontal: theme.spacing.medium,
      },
      familySelector: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: theme.spacing.small,
      },
      familyTextContainer: {
        flexDirection: 'column',
      },
      familyTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.xxsmall,
      },
      familyLabel: {
        color: theme.colors.text.primary,
        fontWeight: '700',
        fontSize: 15,
      },
      familyName: {
        color: theme.colors.text.muted,
        fontWeight: '400',
        fontSize: 12,
        maxWidth: 180,
      },
      profileButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
      },
      profileInitials: {
        color: theme.colors.palette.bone,
        fontWeight: '700',
        fontSize: 11,
      },
      dropdownOverlay: {
        flex: 1,
        backgroundColor: theme.colors.background.overlay,
      },
      dropdown: {
        position: 'absolute',
        left: theme.spacing.large,
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.radius.large,
        paddingVertical: theme.spacing.small,
        minWidth: 200,
        shadowColor: theme.colors.palette.ink,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
      },
      dropdownItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.medium,
        paddingHorizontal: theme.spacing.medium,
        gap: theme.spacing.small,
      },
      dropdownItemActive: {
        backgroundColor: theme.colors.palette.label,
      },
      dropdownItemContent: {
        flex: 1,
        flexDirection: 'column',
      },
      dropdownItemTag: {
        color: theme.colors.text.primary,
        fontWeight: '600',
        fontSize: 14,
      },
      dropdownItemFamily: {
        color: theme.colors.text.muted,
        fontWeight: '400',
        fontSize: 11,
      },
      dropdownItemText: {
        flex: 1,
        color: theme.colors.text.primary,
        fontWeight: '500',
      },
      dropdownItemTextActive: {
        color: theme.colors.button.primary,
        fontWeight: '600',
      },
    }),
    theme,
  };
}
