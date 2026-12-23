# Nestled

A house app for two people: one shared list, the kitchen, notes and money.

It runs on mock data by default, so it works with no network and no Firebase project. One setting
switches it to Firebase.

## Tech

| Part | Library |
| --- | --- |
| Framework | Expo SDK 58, React Native 0.88, expo-router |
| Language | TypeScript, strict |
| Server data | TanStack Query with live listeners |
| Client state | Zustand, for the onboarded flag only |
| Database and sign in | In-memory by default, React Native Firebase 27 behind a switch |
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

## Mock data or Firebase

```bash
EXPO_PUBLIC_DATA_SOURCE=mock       # the default
EXPO_PUBLIC_DATA_SOURCE=firebase
```

The setting is read in `src/library/dataSource.ts` and nowhere else. Screens, hooks, queries and
repositories are the same in both modes.

In mock mode the app starts signed in as Mara, in the house "Ours" with Dev. Mock sign in takes any
finished email with a password of 8 or more characters; the password `wrongpass` shows the wrong
password state.

Firebase is not switched on yet. Before it is: write and test the security rules on the emulator,
turn on Email/Password sign in, then set the variable and rebuild. The Firebase project is
`nestled-d3ed5`, and the config files are in `src/library/firebase/configuration`.

## Development tools

- **Panel:** long press the house name on Home. See the app as either person, let Dev join, empty
  the house, slow loading, show an error, or start again from welcome.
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
  mocks/                  all sample data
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
