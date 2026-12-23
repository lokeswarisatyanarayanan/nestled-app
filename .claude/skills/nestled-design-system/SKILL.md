---
name: nestled-design-system
description: Tokens, components, surfaces, motion, haptics, accessibility and copy style for Nestled's paper and ink design. Use before building or changing any UI.
---

# Nestled design system

Everything lives in `src/library/design`. It knows nothing about groceries, Firebase or TanStack.

Look first: `design/screens/*.jpg` is each screen, `design/design-source.html` has exact sizes, copy
and behaviour, and `design/system/*.jpg` is the kit (tokens, type-sizes, buttons, fields,
picking-things, boxes-rows-messages, layout-and-messages, icons, loaders, motion, haptics, where-everything-starts).
If a kit page and a screen picture disagree, the screen picture wins.

```
theme/        tokens only: colors.ts, typography.ts, spacing.ts, radius.ts, shadows.ts, constants.ts
surface/      SurfaceProvider and useSurface
motion/       usePressScale, usePop, useShake, useTurn, useChangeAfterMount
icons/        drawn from the design with react-native-svg, on a 28 grid with a 1.9 line
components/
  foundation/ NestledText, Screen, PaperBackground, Face, SectionHeading
  actions/    NestledButton, ButtonRow, ChromeKeypad, DeckKeys
  inputs/     NestledTextInput, AddField, QuantityStepper, LevelButtons, CodeField, ChipPicker, ChoiceList
  rows/       TickRow, ListRow
  boxes/      MessageBox, StatBox, CassetteTape
  feedback/   ReelLoader, HouseLoader, HouseLoaderScreen, ChromeSkeleton, ErrorNote, MessageStrip, ScreenMessage, messageStore
  navigation/ TabBar, ScreenHeader, HeaderPill
```

`TapeNote` lives in `src/features/notes/components` and wraps `CassetteTape`. `SpendBars` and
`SettledStamp` live in `src/features/money/components`.

## Colour and meaning

- Page `#E9E4D1`, ink `#1F2B31`, oxblood `#7E1F24`, quiet text `#43473F`, field `#F6F2E4`,
  card `#D3CDB7`, low `#E2BFB2`, line `#C9C3AC`, field border `#6F7267`.
- Oxblood is the slash behind a tape and the wall behind the payphone. As a box or a word it only
  means: needs you, out, error, delete. Ink means fine or done. Chrome means you can press it.
- Links are ink and underlined, never oxblood.
- Mara's face is blush, Dev's is ink: the person who made the house is `blush`, the other is `ink`.
- Components use meaning colours (`colors.meaning`) and the surface. `palette` is not exported.
- `Screen` sets the surface to `paper` or `ink`. `useSurface()` gives text, muted, line, field and
  needsYou for it. There are no `onDark` props. The shop page is ink.
- `theme/tokens.ts` mirrors `design/system/tokens.json`, and a test compares them. Sizes and colours
  come from the theme, never typed in a screen or feature.
- `Screen` has five parts in order: header, content, message, main button, tabs. Only the content
  scrolls, and it fades over the last 20. Nothing floats.
- Messages go through `showMessage` in `messageStore.ts`: one at a time, 6 seconds, Undo on the
  right. A server failure uses `tone: 'failed'` and shows in oxblood words. Mistakes are never a
  message: red border and words under the field, or on the payphone display.
- No signal is a `MessageBox` with `tone="goodToKnow"`, first thing in the content.
- Boxes and buttons have no shadow. Only real objects (keys, tape, coin, frame) do.

## Type

Legibility comes first. IM Fell DW Pica is for page titles and the Nestled name only. Everything
else is DM Sans, including every number inside a title (`ScreenHeader` takes `count` for that).
There is no handwriting font.

Sizes at normal text size, all named variants in `theme/typography.ts`:

| What | Size |
| --- | --- |
| Home title, other titles, shop title | 60, 46, 68 |
| Big numbers | 46 to 54 |
| Shop row, normal row | 30, 23 |
| Notes heading on Home, box title | 26, 24 |
| Main button, second button | 22 and 66 tall, 20 and 62 tall |
| Label, body, small text, tab | 20, 19, 18, 17 |
| Note on a tape | DM Sans bold 29, line height 31, 40 letters |
| House code strip, code boxes | bold 66, bold 36 |
| Fields, add field | 66 tall, 72 tall |

Only face initials are smaller than 17. All text goes through `NestledText` with a named variant
and scales with the phone. Amounts use `formatMoney`.

## Components to reach for

- `AddField`: label, field and the chrome plus key. On Home, the List and in the shop.
- `QuantityStepper`: chrome minus and plus keys around a value.
- `LevelButtons`: Low and Out. Nothing pressed means plenty; pressing the pressed one clears it.
- `HeaderPill`: the outlined pill at the top right (House, Kitchen).
- `CassetteTape`: the tape on the 350 by 222 design, reels at top 126, label at left 31, top 15,
  width 290, height 94. Always straight. The oxblood slash sits behind it, full width.
- `ChromeKeypad`: brushed steel plate, 6 px ink frame, full width oxblood wall behind.
- `NestledButton`: solid (main), outlined (second), attention (needs you), danger (delete, oxblood
  words only), link (ink, underlined). Off is card colour with quiet words.

## Behaviour

- Touch targets are at least 44. Every control has a role, a label and a state.
- Content scrolls and footer buttons stay reachable on small phones and at large text.
- One main button per screen, at the bottom.
- Motion is under 400 ms and respects reduced motion: press 100, tick 220, reel 360, page 260,
  new note 380, stamp 340, shake 300. `TickRow` animates only when the value changes.
- Haptics go through `src/library/haptics/haptics.ts`: light for any button, key for a payphone
  key, select for Low, Out and tabs, medium for a tick at the shop, success for joined, posted or
  saved, error for a wrong code or password, warning for delete or leave, heavy for the coin split
  and the settled stamp.
- One `StyleSheet.create` at the bottom of each file. Components take plain props and callbacks.

## Copy

Short, plain and warm, from `design/design-source.html`. No exclamation marks. Say what happened
and what happens next. Errors say what to do. Never say whether an email has an account.

## Checking

The gallery at `/gallery` (development only, `src/development/gallery`) shows every component on
paper and ink, at normal and largest text, in loading, error and disabled states.
`EXPO_PUBLIC_START_ROUTE=/gallery npx expo start` opens straight on it.
