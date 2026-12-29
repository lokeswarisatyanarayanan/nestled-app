# Nestled

A two person house app: one shared list, the kitchen, notes and money. Expo, React Native,
TypeScript strict, expo-router, TanStack Query, Zustand for client state only. The app always runs
on Firebase. Jest runs on the memory database and the sample data.

## Rules

- No code comments. Full readable names. Small files. No logic in screens.
- Ask before committing. Never push. One commit per step, with tsc, lint and tests green.
- Never run a Firebase command. The CLI on this machine may be signed in to a work project.
  Nestled is `nestled-d3ed5`. Spark plan only: no Cloud Functions, no phone auth.
- Moving files and changing behaviour go in separate commits.
- `design/` is reference only. Never import from it. `design/screens/*.jpg` is what each screen
  must look like, `design/design-source.html` has sizes, copy and behaviour, and `design/system/*.jpg`
  is the brand and design kit. The design wins. If a kit page and a screen picture disagree, the
  screen picture wins.
- Three fonts, each with one job. Young Serif is for page titles only, never numbers. Kalam 700 is
  for notes only. DM Sans is everything else and every number, the rupee sign included. Every size,
  colour, space and corner comes from `design/system/tokens.json` through the theme, never typed
  into a screen. No slanted lines. Oxblood as a box or a word only means needs you, out, error or
  delete.

## Where things go

- `app/` holds routes only. Each file re-exports a screen.
- `src/features/<name>` is one product area: onboarding, account, house, groceries, notes, money, home.
- `src/library/<name>` is shared: design, database, auth, query, session, haptics, storage, error,
  money, time, text, activity, navigation, picture, textReading.
- `src/mocks` holds sample data for tests only, never imported by the app. `src/development` holds
  the panel and gallery, never in a release.
- app imports features. Features import library. Library imports neither. Features do not import
  each other, except `home`, which may import the `index.ts` of groceries, notes, money and house.

## Data

- The app always uses Firebase. `jest.setup.ts` swaps `database` and `authClient` for the memory
  versions, so tests never touch Firebase.
- `firestore.rules` is a copy of the published rules. Never change it here.
- Repositories are written once on `database` and `authClient`. Only `firestoreDatabase.ts` and
  `firebaseAuthClient.ts` import `@react-native-firebase`.
- A receipt picture is read on the phone and deleted at once. It is never uploaded or stored. Only
  `pictureClient.ts` imports `expo-image-picker` and only `readTextInPicture.ts` imports
  `expo-text-extractor`.
- Anything from the database lives in TanStack Query through `liveQueryOptions`. Never copy it into
  Zustand or SecureStore.
- List actions never wait for the server and never show a spinner. A server failure shows in the message strip.

## Checks

`npm run typecheck`, `npm run lint`, `npm test`. See the skills in `.claude/skills` for detail.
