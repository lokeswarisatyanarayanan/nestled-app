import { StyleSheet } from 'react-native';

import { useTheme } from '@library/design/hooks';

export function useComponentStyles() {
  const theme = useTheme();

  return {
    cartItem: StyleSheet.create({
      container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.radius.large,
        padding: theme.spacing.medium,
        marginBottom: theme.spacing.medium,
        shadowColor: theme.colors.palette.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
      },
      icon: {
        width: 44,
        height: 44,
        marginRight: theme.spacing.medium,
      },
      content: {
        flex: 1,
      },
      name: {
        fontWeight: '600',
        color: theme.colors.text.primary,
      },
      note: {
        color: theme.colors.text.muted,
        marginTop: theme.spacing.xxsmall,
        fontStyle: 'italic',
      },
      rightSection: {
        alignItems: 'flex-end',
        gap: theme.spacing.small,
      },
      quantityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.small,
      },
      quantityButton: {
        padding: theme.spacing.xsmall,
        backgroundColor: theme.colors.palette.pink100,
        borderRadius: theme.radius.medium,
      },
      quantity: {
        fontWeight: '700',
        color: theme.colors.text.primary,
        minWidth: 20,
        textAlign: 'center',
      },
      memberBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
      },
      memberInitials: {
        color: theme.colors.palette.white,
        fontWeight: '700',
        fontSize: 11,
      },
    }),

    modeToggle: StyleSheet.create({
      container: {
        flexDirection: 'row',
        backgroundColor: theme.colors.palette.pink100,
        borderRadius: theme.radius.pill,
        padding: theme.spacing.xxsmall,
        gap: theme.spacing.xxsmall,
      },
      pill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.small,
        paddingHorizontal: theme.spacing.medium,
        borderRadius: theme.radius.pill,
        gap: theme.spacing.xsmall,
      },
      pillActive: {
        backgroundColor: theme.colors.button.primary,
      },
      pillText: {
        color: theme.colors.text.muted,
        fontWeight: '600',
      },
      pillTextActive: {
        color: theme.colors.palette.white,
      },
    }),

    storeSelector: StyleSheet.create({
      container: {
        marginBottom: theme.spacing.large,
      },
      label: {
        color: theme.colors.text.muted,
        marginBottom: theme.spacing.small,
        fontWeight: '600',
      },
      scrollContent: {
        gap: theme.spacing.small,
      },
      chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.small,
        paddingHorizontal: theme.spacing.medium,
        borderRadius: theme.radius.large,
        backgroundColor: theme.colors.background.card,
        borderWidth: 1.5,
        borderColor: theme.colors.border.default,
        gap: theme.spacing.xsmall,
      },
      chipSelected: {
        backgroundColor: theme.colors.button.primary,
        borderColor: theme.colors.button.primary,
      },
      chipText: {
        color: theme.colors.text.primary,
        fontWeight: '600',
      },
      chipTextSelected: {
        color: theme.colors.palette.white,
      },
    }),

    categorySection: StyleSheet.create({
      card: {
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.radius.large,
        padding: theme.spacing.medium,
        marginBottom: theme.spacing.large,
        shadowColor: theme.colors.palette.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 6,
      },
      header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.small,
      },
      iconWrapper: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: theme.colors.palette.pink100,
        justifyContent: 'center',
        alignItems: 'center',
      },
      title: {
        flex: 1,
        fontWeight: '700',
        color: theme.colors.text.primary,
      },
      count: {
        color: theme.colors.text.muted,
      },
      divider: {
        marginVertical: theme.spacing.medium,
      },
      items: {},
    }),

    cartItemRow: StyleSheet.create({
      container: {
        position: 'relative',
        paddingTop: theme.spacing.small,
        paddingBottom: theme.spacing.small,
      },
      containerWithBorder: {
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border.default,
        marginBottom: theme.spacing.small,
        paddingBottom: theme.spacing.medium,
      },
      containerPickedUp: {
        backgroundColor: theme.colors.palette.pink50,
        marginHorizontal: -theme.spacing.medium,
        paddingHorizontal: theme.spacing.medium,
        borderRadius: theme.radius.medium,
      },
      containerAssigned: {
        backgroundColor: theme.colors.palette.pink50,
        marginHorizontal: -theme.spacing.medium,
        paddingHorizontal: theme.spacing.medium,
        borderRadius: theme.radius.medium,
        borderLeftWidth: 3,
        borderLeftColor: theme.colors.button.primary,
      },
      mainRow: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: theme.colors.border.default,
        marginRight: theme.spacing.small,
        justifyContent: 'center',
        alignItems: 'center',
      },
      checkboxSelected: {
        backgroundColor: theme.colors.button.primary,
        borderColor: theme.colors.button.primary,
      },
      icon: {
        width: 40,
        height: 40,
        marginRight: theme.spacing.medium,
      },
      iconFaded: {
        opacity: 0.5,
      },
      content: {
        flex: 1,
      },
      name: {
        fontWeight: '600',
        color: theme.colors.text.primary,
      },
      namePickedUp: {
        textDecorationLine: 'line-through',
        color: theme.colors.text.muted,
      },
      nameNA: {
        color: theme.colors.text.muted,
      },
      quantitySection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.small,
        marginRight: theme.spacing.small,
      },
      quantityButton: {
        padding: theme.spacing.xsmall,
        backgroundColor: theme.colors.palette.pink100,
        borderRadius: theme.radius.medium,
      },
      quantity: {
        fontWeight: '700',
        color: theme.colors.text.primary,
        minWidth: 20,
        textAlign: 'center',
      },
      pickedUpBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.xsmall,
      },
      quantityText: {
        fontWeight: '600',
        color: theme.colors.button.primary,
      },
      secondRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: theme.spacing.xsmall,
        paddingLeft: 40 + theme.spacing.medium,
      },
      addNoteButton: {
        paddingVertical: theme.spacing.xxsmall,
        paddingHorizontal: theme.spacing.small,
        borderWidth: 1,
        borderColor: theme.colors.border.default,
        borderRadius: theme.radius.small,
      },
      addNoteText: {
        fontSize: 12,
        color: theme.colors.text.primary,
        fontWeight: '600',
      },
      noteDisplay: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.xxsmall,
        marginRight: theme.spacing.medium,
      },
      noteText: {
        flex: 1,
        fontSize: 12,
        color: theme.colors.text.muted,
        fontStyle: 'italic',
      },
      editButton: {
        fontSize: 10,
        fontWeight: '800',
        color: theme.colors.text.primary,
      },
      addedByText: {
        fontSize: 11,
        color: theme.colors.text.placeholder,
      },
      noteSection: {
        marginTop: theme.spacing.small,
        paddingLeft: 40 + theme.spacing.medium,
      },
      noteInput: {
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.radius.medium,
        borderWidth: 1.5,
        borderColor: theme.colors.palette.neutral400,
        padding: theme.spacing.small,
        color: theme.colors.text.primary,
        fontSize: 13,
        minHeight: 60,
        textAlignVertical: 'top',
      },
      doneButton: {
        alignSelf: 'flex-end',
        marginTop: theme.spacing.small,
        paddingVertical: theme.spacing.xsmall,
        paddingHorizontal: theme.spacing.medium,
        backgroundColor: theme.colors.button.primary,
        borderRadius: theme.radius.small,
      },
      doneButtonText: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.palette.white,
      },
    }),

    noteSheet: StyleSheet.create({
      overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'flex-end',
      },
      keyboardView: {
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
        width: 48,
        height: 48,
        marginRight: theme.spacing.medium,
      },
      itemInfo: {
        flex: 1,
      },
      itemName: {
        fontWeight: '700',
        color: theme.colors.text.primary,
      },
      itemMeta: {
        color: theme.colors.text.muted,
        marginTop: theme.spacing.xxsmall,
      },
      inputSection: {
        marginBottom: theme.spacing.large,
      },
      label: {
        color: theme.colors.text.muted,
        fontWeight: '600',
        marginBottom: theme.spacing.small,
      },
      input: {
        backgroundColor: theme.colors.palette.pink50,
        borderRadius: theme.radius.medium,
        padding: theme.spacing.medium,
        color: theme.colors.text.primary,
        fontSize: 14,
        minHeight: 80,
        textAlignVertical: 'top',
      },
      actions: {
        flexDirection: 'row',
        gap: theme.spacing.medium,
      },
      cancelButton: {
        flex: 1,
        paddingVertical: theme.spacing.medium,
        borderRadius: theme.radius.medium,
        backgroundColor: theme.colors.palette.pink50,
        alignItems: 'center',
      },
      cancelText: {
        color: theme.colors.text.muted,
        fontWeight: '600',
      },
      saveButton: {
        flex: 1,
        paddingVertical: theme.spacing.medium,
        borderRadius: theme.radius.medium,
        backgroundColor: theme.colors.button.primary,
        alignItems: 'center',
      },
      saveText: {
        color: theme.colors.palette.white,
        fontWeight: '600',
      },
    }),

    mightNeed: StyleSheet.create({
      container: {
        marginTop: theme.spacing.large,
        paddingTop: theme.spacing.large,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border.default,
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
      title: {
        fontWeight: '700',
        color: theme.colors.text.primary,
      },
      scrollContent: {
        gap: theme.spacing.medium,
        paddingBottom: theme.spacing.small,
      },
      card: {
        width: 100,
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.radius.large,
        padding: theme.spacing.medium,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border.default,
        borderStyle: 'dashed',
      },
      addBadge: {
        position: 'absolute',
        top: theme.spacing.xsmall,
        right: theme.spacing.xsmall,
      },
      icon: {
        width: 40,
        height: 40,
        marginBottom: theme.spacing.xsmall,
      },
      itemName: {
        fontWeight: '600',
        color: theme.colors.text.primary,
        textAlign: 'center',
      },
      listName: {
        color: theme.colors.text.muted,
        fontSize: 10,
        marginTop: theme.spacing.xxsmall,
      },
    }),

    shareSheet: StyleSheet.create({
      overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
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
        marginBottom: theme.spacing.medium,
      },
      title: {
        color: theme.colors.text.primary,
        fontWeight: '700',
      },
      membersGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.small,
        marginBottom: theme.spacing.large,
      },
      memberCard: {
        alignItems: 'center',
        paddingVertical: theme.spacing.medium,
        paddingHorizontal: theme.spacing.large,
        borderRadius: theme.radius.large,
        backgroundColor: theme.colors.palette.pink50,
        minWidth: 90,
      },
      avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.small,
      },
      avatarText: {
        color: theme.colors.palette.white,
        fontWeight: '700',
        fontSize: 16,
      },
      memberName: {
        color: theme.colors.text.primary,
        fontWeight: '600',
        textAlign: 'center',
      },
      appUserBadge: {
        position: 'absolute',
        top: theme.spacing.xsmall,
        right: theme.spacing.xsmall,
      },
      cancelButton: {
        paddingVertical: theme.spacing.medium,
        borderRadius: theme.radius.medium,
        backgroundColor: theme.colors.palette.pink100,
        alignItems: 'center',
      },
      cancelText: {
        color: theme.colors.text.muted,
        fontWeight: '600',
      },
    }),

    theme,
  };
}
