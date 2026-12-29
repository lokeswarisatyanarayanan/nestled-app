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
motion/       usePressFeedback, usePressScale, usePop, useShake, useGlow, useCountTo, useTickHold, useSheetSlide
icons/        drawn from the design with react-native-svg, on a 28 grid with a 1.9 line
components/
  foundation/ NestledText, Page, Sheet, Section, TabsBelow, PaperBackground, Face, TextScalePreview
  actions/    NestledButton, RoundButton, Touchable, ButtonRow, ChromeKeypad, DeckKeys
  inputs/     NestledTextInput, AddField, AddSearchField, SegmentedTabs, ChipButtons, ChipPicker, ChoiceList,
              QuantityStepper, LevelPill, LevelButtons, SwitchKnob, CodeField
  rows/       TickRow, ListRow
  boxes/      MessageBox, NoteCard, CassetteTape
  feedback/   ReelLoader, HouseLoader, HouseLoaderScreen, ChromeSkeleton, ErrorNote, MessageStrip, ScreenMessage,
              ThinBar, messageStore
  navigation/ TabBar, ScreenHeader, HeaderPill, HeaderButton
```

`TapeNote` lives in `src/features/notes/components` and wraps `CassetteTape`. `SettledBox` and
`CoinDrop` live in `src/features/money/components`.

## Colour and meaning

- Page `#E9E4D1`, ink `#1F2B31`, oxblood `#7E1F24`, quiet text `#43473F`, field and card
  `#F6F2E4`, chosen `#D3CDB7`, low `#E2BFB2`, line `#D5CFBA`, soft line `#CFC8B2`, field border
  `#85816D`, behind a sheet `#737568`.
- There are no slanted lines anywhere. Oxblood is the wall behind the payphone and the block the
  welcome house stands on. As a box or a word it only means: needs you, out, error, delete. Ink
  means fine or done. Chrome means you can press it.
- Word buttons are ink, never oxblood unless they delete.
- Mara's face is blush, Dev's is ink: the person who made the house is `blush`, the other is `ink`.
- Components use meaning colours (`colors.meaning`) and the surface. `palette` is not exported.
- `Page` sets the surface to `paper` or `ink`. `useSurface()` gives text, muted, line, field and
  needsYou for it. There are no `onDark` props. The shop page is ink.
- `theme/tokens.ts` mirrors `design/system/tokens.json`, and a test compares them. Sizes and colours
  come from the theme, never typed in a screen or feature.
- `Page` has five parts in order: header, content, message, main button, tabs. Only the content
  scrolls, and it fades over the last 20. Nothing floats. Every page inside `app/(tabs)` keeps the
  tab bar; kitchen, month and settings live in the stack of the tab they belong to.
- `Section` is a title and one card holding its rows: 24 between sections, 8 from title to card,
  thin lines between rows and none after the last. Never a card inside a card.
- `Sheet` is for a short job: only as tall as its content, grabber, swipe down, Cancel at the top
  left, the page behind dimmed. Cancel puts every change back, and asks first when something was
  typed (`hasTyped`). Back only inside a job with steps. Never a sheet on a sheet. Sheet routes
  live in `app/(sheets)`.
- Messages go through `showMessage` in `messageStore.ts`: one at a time, 6 seconds, Undo on the
  right. A server failure uses `tone: 'failed'` and shows in oxblood words. Mistakes are never a
  message: red border and words under the field, or on the payphone display.
- No signal is a `MessageBox` with `tone="goodToKnow"`, first thing in the content.
- Boxes and buttons have no shadow. Only real objects (keys, tape, coin, frame) do.

## Type

Three fonts, each with one job.

- Young Serif 400 is for page titles only: the Nestled name, tab titles, page titles, the tour
  title and the loader line. Never a number, never a button.
- Kalam 700 is for notes only: the note on the tape, shown and while typing, and the last note on
  Home.
- DM Sans is everything else and every number, the rupee sign included: amounts, the shop count,
  sheet titles, section names, rows, labels, fields, buttons, tabs and messages.

Sizes at normal text size, all named variants in `theme/typography.ts`, all from `tokens.json`:

| What | Variant | Size |
| --- | --- | --- |
| Nestled name | `wordmark` | Young Serif 62 |
| Tab title, page title, tour title, loader line | `titleTab`, `title`, `titleTour`, `loaderMessage` | Young Serif 30, 25, 34, 24 |
| Shop title, sheet title | `titleShop`, `titleSheet` | DM Sans 600, 30 and 18 |
| Big amount, over 8 letters | `amountVariantFor` | DM Sans 600, 38 and 32 |
| Section name, box title | `heading`, `boxTitle` | DM Sans 600, 17 and 18 |
| Row, shop row, bought row | `rowTitleRegular`, `rowTitleLarge`, `rowTitleDone` | DM Sans 500, 19, 25, 18 |
| Row value, row amount, small line | `rowValue`, `rowAmount`, `caption` | 17, 18, 15 |
| Main button, other button, header word, Cancel | `buttonMain`, `button`, `headerWord`, `cancel` | 18, 17, 17, 17 |
| Field, label, help, chip, message, tab | | 19, 16, 16, 17, 17, 13 |
| Note on a tape, over 28 letters, writing, on Home | `tapeNote`, `tapeNoteLong`, `tapeNoteWriting`, `noteOnHome` | Kalam 27, 24, 25, 20 |

No font names or sizes inside screens or features. All text goes through `NestledText` with a
named variant and scales with the phone. Tab and shop titles stay on one line and shrink to fit.
Amounts use `formatMoney`.

## Components to reach for

- `AddField`: a button that looks like the field with the chrome plus key. It opens the add page
  (`app/(house)/add.tsx`), where `AddSearchField` is the real field with Cancel or Done beside it.
- `SegmentedTabs`: To get and Kitchen side by side on Shopping.
- `LevelPill`: Fine, Low or Out at the end of a kitchen row. A tap moves to the next one.
- `ChipButtons`: a title and chips that act at once (often bought, one tap replies). `ChipPicker`
  is for choosing one.
- `NoteCard`: the last note on Home, with Reply.
- `ThinBar`: spent against the month. `SwitchKnob`: shown by `ListRow` when `switchedOn` is set.
- `ListRow` draws its own arrow when it opens something, and none when it has a plus, a switch or
  a trailing piece. `TickRow` waits 620 ms before a ticked row moves.
- `QuantityStepper`: chrome minus and plus keys around a value.
- `LevelButtons`: Low and Out, used by the tour only.
- `HeaderButton` and `HeaderPill`: a word at the top right (Edit, Done), or the two faces on Home.
- `CassetteTape`: the tape on the 350 by 222 design, reels at top 126. Always straight, nothing
  behind it.
- `ChromeKeypad`: brushed steel plate, full width oxblood wall behind.
- `NestledButton`: solid (main, 54), outlined (second, 50, 1 px line), attention (needs you),
  danger (delete, oxblood words only), link (ink word). Off is the chosen colour with quiet words.
  Corners are 12.

## Behaviour

- Touch targets are at least 44. Every control has a role, a label and a state.
- Content scrolls and footer buttons stay reachable on small phones and at large text.
- One main button per screen, at the bottom.
- Every touch answers, and the answer lives in the shared component, never in a screen:
  `NestledButton` in a page or sheet footer is a deck key that stands 3 proud and sinks flat with
  the deck sound; any other button sinks 2 and darkens; `ListRow` and `TickRow` darken across the
  whole card and the arrow moves 5; chips and tab icons shrink then pop; `TickRow` draws its tick,
  strikes the name, waits 620 ms and only then moves, and a second tap in that time undoes it;
  `QuantityStepper` rolls its number; `ListRow glowKey` lights a new line and lets it fade.
  `Touchable` gives the same answer to header words, Undo, choices and level pills.
- A row that opens something gets its arrow from `ListRow` because it has `onPress`. A row with
  no `onPress` has none.
- Reduced motion keeps the darkening, the buzz and the glow and drops every movement.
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
- Every control is at least 44 by 44 with a spoken name; `components/__tests__/everyControl.test.tsx`
  checks it. Add a new control there.
- One main button at the bottom of a page or sheet, and at most one more inside a `MessageBox`.
  `navigation/__tests__/usabilityRules.test.ts` reads the screens and fails on a second one.

## Copy

Short, plain and warm, from `design/design-source.html`. No exclamation marks. Say what happened
and what happens next. Errors say what to do. Never say whether an email has an account.

## Checking

The gallery at `/gallery` (development only, `src/development/gallery`) shows every component on
paper and ink, at normal and largest text, in loading, error and disabled states.
`EXPO_PUBLIC_START_ROUTE=/gallery npx expo start` opens straight on it.
