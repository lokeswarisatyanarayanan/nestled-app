---
name: nestled-design-system
description: Tokens, components, surfaces, motion, haptics, accessibility and copy style for Nestled's paper and ink design. Use before building or changing any UI.
---

# Nestled design system

Everything lives in `src/library/design`. It knows nothing about groceries, Firebase or TanStack.

```
theme/        tokens only: colors.ts, typography.ts, spacing.ts, radius.ts, constants.ts
surface/      SurfaceProvider and useSurface
motion/       usePressScale, usePop, useShake, useTurn, useChangeAfterMount
icons/        drawn from the design with react-native-svg
components/
  foundation/ NestledText, Screen, PaperBackground, Face, SectionHeading
  actions/    NestledButton, ButtonRow, ChromeKeypad, DeckKeys
  inputs/     NestledTextInput, CodeField, ChipPicker, ChoiceList
  rows/       TickRow, ListRow
  boxes/      MessageBox, StatBox
  feedback/   ReelLoader, HouseLoader, HouseLoaderScreen, ChromeSkeleton, ErrorNote, Toast, showToast
  navigation/ TabBar, ScreenHeader
```

`LevelPicker` lives in `src/features/groceries/components`. `SpendBars` and `SettledStamp` live in
`src/features/money/components`. `TapeNote` lives in `src/features/notes/components`.

## Colour and meaning

- Paper `#E9E4D1`, ink `#1F2B31`, oxblood `#7E1F24`. No pink anywhere.
- Oxblood means it needs you or it is an error. Ink means fine. Chrome means you can press or turn it.
- Components use meaning colours (`colors.meaning`) and the surface, never `palette`.
- `Screen` sets the surface to `paper` or `ink`. `useSurface()` gives text, muted, line, field and
  needsYou for it. There are no `onDark` props. Shop screens are ink.
- Success and info toasts are ink. Only errors are oxblood.

## Type

- IM Fell DW Pica for titles. DM Sans for body and every number. Nanum Pen Script only for
  handwriting and house codes.
- All text goes through `NestledText` with a named variant. Text scales with the phone.
- Amounts always use a DM Sans variant and `formatMoney`, because the other fonts have no rupee sign.

## Behaviour

- Touch targets are at least 44. Every control has a role, a label and a state.
- Content scrolls and footer buttons stay reachable on small phones and at large text.
- Motion hooks respect reduced motion. `TickRow` and `LevelButton` animate only when the value changes.
- Haptics go through `src/library/haptics/haptics.ts`: select for picking, light for buttons,
  medium for a tick, success for finishing, warning for remove, error for a wrong code or password.
- One `StyleSheet.create` at the bottom of each file. Components take plain props and callbacks.

## Copy

Short, plain and warm, from `design/design-source.html`. No exclamation marks. Say what happened
and what happens next. Errors say what to do. Never say whether an email has an account.

## Checking

The gallery at `/gallery` (development only, `src/development/gallery`) shows every component on
paper and ink, at normal and largest text, in loading, error and disabled states.
`EXPO_PUBLIC_START_ROUTE=/gallery npx expo start` opens straight on it.
