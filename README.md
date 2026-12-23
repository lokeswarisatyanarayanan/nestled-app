# Nestled

A house app for two people: one shared list, the kitchen, notes and money.

The app runs on Firebase. Tests run on a memory database with sample data, so they need no network.

## Tech

| Part | Library |
| --- | --- |
| Framework | Expo SDK 58, React Native 0.88, expo-router |
| Language | TypeScript, strict |
| Server data | TanStack Query with live listeners |
| Client state | Zustand, for the onboarded flag only |
| Database and sign in | React Native Firebase 27. A memory version for tests |
| Animation | React Native Reanimated 4 |
| Tests | Jest, jest-expo, React Native Testing Library |

## Running it

```bash
npm install
npx expo run:ios        # or: npx expo run:android
```

`npm ci` may fail on the lock file; `npm install` works. A new native package, icon or splash
needs `npx expo run:ios` again. For everyday work, `npx expo start` is enough.

Other scripts:

```bash
npm run typecheck
npm run lint
npm test
```

## Firebase and tests

The app always uses Firebase: Firestore for the house and Email/Password for sign in. The project
is `nestled-d3ed5`, and the config files are in `src/library/firebase/configuration`.
`firestore.rules` is a copy of the published security rules.

`src/library/database/database.ts` and `src/library/auth/authClient.ts` are the only doors. In Jest,
`jest.setup.ts` swaps both for `memoryDatabase` and `memoryAuthClient`, and `src/mocks` holds the
sample house. Nothing in the app imports `src/mocks` or the memory versions, and a test checks that.

Never run a Firebase command from this machine.

## Development tools

- **Panel:** long press the house name on Home. It opens the gallery.
- **Gallery:** `/gallery` shows every component on paper and ink, at normal and largest text.
- **Start route:** `EXPO_PUBLIC_START_ROUTE=/gallery npx expo start` opens straight on a route.

None of these are in a release build.

## Structure

```
app/                      routes only, each file re-exports a screen
  (getting-in)/           welcome, tour, sign-in, house, confirm
    (with-house)/         invite, first-time, pick. Waits for the session
  (tabs)/                 home, list, notes, money
  (house)/                shop, finish, item, kitchen, write-note, edit-note, settings, bill,
                          split, settle, question.
                          Waits for the session, and leaves when you sign out
src/
  features/
    onboarding/  account/  house/  groceries/  notes/  money/  home/
  library/
    design/  database/  auth/  query/  session/  haptics/  storage/  error/
    money/  time/  text/  activity/  navigation/
  mocks/                  sample data, for tests only
  development/            panel and gallery
design/                   reference only: design-source.html, screens/*.jpg and system/*.jpg (the kit)
```

Inside a feature, only the folders it needs:

```
domain/                   types and rules, plain TypeScript
data/                     one repository per collection, plus batches across collections
query/                    keys, query options, mutations
screens/<name>/           the screen, one hook for it, components only it uses
components/               shared by two or more screens of the feature
index.ts                  its public door
```

Import rules: app imports features, features import library, library imports neither. Features do
not import each other, except `home`, which puts groceries, notes, money and house together.

## Data

- Anything from the database is a TanStack query built with `liveQueryOptions`. It is never copied
  into Zustand or SecureStore.
- List actions never wait for the server and never show a spinner. A server failure shows in the message strip.
- Writes to more than one document use a batch.
- Items on the list and in the kitchen use the id `familyId` plus the normalised name, so both
  phones adding milk make one row.
- Money is rupees only, stored as whole paise, shown with `formatMoney`.

## Design

Paper and ink. Oxblood means it needs you, ink means fine, chrome means you can press it. The
tokens and components are in `src/library/design`. `design/design-source.html` is the playable
design and the source of truth for copy, sizes and behaviour. `design/system/*.jpg` is the brand and
design kit: tokens, type sizes, buttons, fields, icons, loaders, motion and haptics. Where a kit page
and a screen picture disagree, the screen picture wins.

## For Claude

`CLAUDE.md` has the rules. `.claude/skills` has five skills: architecture, new feature, data,
design system and check.
