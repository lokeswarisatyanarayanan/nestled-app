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

`TapeNote` lives in `src/features/notes/components` and wraps `CassetteTape`. It takes `speaking`
(a big Caprasimo line and a DM Sans line under it) for the greeting on Home and "Dev said" on
Notes. `SpentBar` and `SettledBox` live in `src/features/money/components`.

## Colour and meaning

- Page `#E9E4D1`, ink `#1F2B31`, oxblood `#7E1F24`, quiet text `#43473F`, field `#F6F2E4`,
  card `#D3CDB7`, low `#E2BFB2`, line `#C9C3AC`, field border `#6F7267`.
- There are no slanted lines anywhere. Oxblood is the straight band behind a tape, the wall behind
  the payphone and the block the welcome house stands on. As a box or a word it only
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

Three voices, and legibility comes first.

- Caprasimo 400 is the app speaking: the Nestled name, page titles (with their count, "5 to get"),
  the greeting, big amounts, section and chip group names, box and choice titles, the house code,
  the finding line, and every button in the `Screen` footer. Never under 24.
- Kalam 700 is people speaking: only the note on the tape, shown and while typing.
- DM Sans is everything else: rows, labels, fields, tabs, messages, links and buttons inside the
  content. Never under 17 except face initials.
- Caprasimo has no rupee sign. `NestledText` draws any `₹` in a Caprasimo variant as DM Sans 700
  at 0.8 of the size, so screens just pass `formatMoney`.
- Buttons pick their own voice: `NestledButton` uses Caprasimo 24 inside the `Screen` footer (or
  with `isMainButton`, as on the welcome screen) and DM Sans 20 anywhere else.

Sizes at normal text size, all named variants in `theme/typography.ts`, all from `tokens.json`:

| What | Variant | Size |
| --- | --- | --- |
| Nestled name | `wordmark` | 92 |
| Tab title, month name, inner title | `titleTab`, `titleMonth`, `title` | 52, 44, 34 |
| Shop count, shop done, tour title | `titleShop`, `titleShopDone`, `titleTour` | 72, 40, 50 |
| Greeting, long greeting (over 15 letters) | `greeting`, `greetingLong` | 40, 32 |
| Line under the greeting | `underGreeting` | DM Sans 600, 20 |
| Big amount by length (6, 8, longer) | `amountVariantFor` | 72, 58, 46 |
| Box title, choice title, section name | `boxTitle`, `choiceTitle`, `heading` | 26, 25, 25 |
| Footer button | `buttonMain` | 24 |
| House code, finding line | `codeStrip`, `loaderMessage` | 66, 34 |
| Note on a tape, long, writing | `tapeNote`, `tapeNoteLong`, `tapeNoteWriting` | Kalam 31, 27, 27 |
| Shop row, normal row | `rowTitleLarge`, `rowTitleRegular` | 30, 23 |
| Button in the content, label, field, body, small, tab | | 20, 20, 22, 19, 18, 17 |

No font names or sizes inside screens or features. All text goes through `NestledText` with a
named variant and scales with the phone. Tab, month and shop titles stay on one line and shrink
to fit. Amounts use `formatMoney`.

## Components to reach for

- `AddField`: label, field and the chrome plus key. On Home, the List and in the shop.
- `QuantityStepper`: chrome minus and plus keys around a value.
- `LevelButtons`: Low and Out. Nothing pressed means plenty; pressing the pressed one clears it.
- `HeaderPill`: the outlined pill at the top right (House, Kitchen).
- `CassetteTape`: the tape on the 350 by 222 design, reels at top 126, label at left 31, top 15,
  width 290, height 94. Always straight. A straight oxblood band sits behind it, full width, from
  111 down the tape (scaled with it) to 20 below. Pass `showsBand={false}` when a red box is
  already on the page.
- `ChromeKeypad`: brushed steel plate, 6 px ink frame, full width oxblood wall behind.
- `NestledButton`: solid (main), outlined (second), attention (needs you), danger (delete, oxblood
  words only), link (ink, underlined). Off is card colour with quiet words.

## Behaviour

- Touch targets are at least 44. Every control has a role, a label and a state.
- Content scrolls and footer buttons stay reachable on small phones and at large text.
- One main button per screen, at the bottom.
- Motion is under 400 ms and respects reduced motion: press 100, tick 220, reel 360, page 260,
  new note 380, settled coins 380, shake 300. `TickRow` animates only when the value changes.
- Haptics go through `src/library/haptics/haptics.ts` and sounds through
  `src/library/sound/sounds.ts`. Nothing else imports `expo-haptics` or `expo-audio`, so the
  Sounds and Buzz switches in Your house turn them off everywhere. The table is
  `design/system/haptics-and-sound.jpg`:

  | What | Buzz | Sound |
  | --- | --- | --- |
  | Payphone key | key (rigid) | key |
  | Chrome plus and minus, the plus on the add field | medium | chrome |
  | Deck keys | medium | deck |
  | Tick in the shop | medium | tick |
  | Splitting a coin, bill saved | success | coin |
  | Settled, two coins become one | success | coin |
  | Note posted | success | tape |
  | Any other button | light | none |
  | Low, Out, chips, tabs | select | none |
  | Something is wrong | error | none |
  | Delete, leave | warning | none |

  Keys buzz and sound as the finger goes down. Coins and the tape do when the thing lands.
- One `StyleSheet.create` at the bottom of each file. Components take plain props and callbacks.

## Copy

Short, plain and warm, from `design/design-source.html`. No exclamation marks. Say what happened
and what happens next. Errors say what to do. Never say whether an email has an account.

## Checking

The gallery at `/gallery` (development only, `src/development/gallery`) shows every component on
paper and ink, at normal and largest text, in loading, error and disabled states.
`EXPO_PUBLIC_START_ROUTE=/gallery npx expo start` opens straight on it.
