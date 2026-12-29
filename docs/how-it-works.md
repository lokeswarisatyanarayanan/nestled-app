# How it works

## Structure

```
app/                  routes only, each file re-exports a screen
  (getting-in)/       welcome, tour, sign in, making or joining a house
  (tabs)/             home, list, notes, money and the pages under them
  (sheets)/           small jobs that slide up, like an item or a bill
  (house)/            full pages without tabs: add and shop
src/
  features/           onboarding, account, house, groceries, notes, money, home
  library/            shared code: design, database, auth, query, sound and others
  mocks/              sample data, for tests only
  development/        panel and gallery, never in a release
design/               design pictures, kept off GitHub. Only tokens.json is here, a test reads it
```

A feature has only the folders it needs:

```
domain/               types and rules, plain TypeScript
data/                 reading and writing the database
query/                queries and mutations
state/                small client state
screens/<name>/       the screen, its hook and its own components
components/           shared by two or more screens
index.ts              what other code may import
```

`app` imports features. Features import library. Library imports neither. Features do not import
each other, except `home`, which puts them together.

## Data

- Firebase is the source of truth. Firestore holds the house, and sign in is email and password.
- Everything from the database is a live TanStack query, so both phones stay in step.
- List actions show at once and do not wait for the server.
- An item's id is the house plus its name, so both phones adding milk make one row.
- Money is stored in whole paise.
- `firestore.rules` is a copy of the published rules.

## Receipts

`expo-text-extractor` reads the text on the phone. Plain rules in
`src/features/home/domain/receipt.ts` turn it into a bill. The picture is never uploaded, and it is
deleted after reading.

## Tests

Jest runs on a memory database with a sample house, so no network is needed. One long test follows
two people from sign up to leaving the house.

## Tools

- Panel: long press the two faces on Home.
- Gallery: `/gallery` shows every component.
- Start on any screen: `EXPO_PUBLIC_START_ROUTE=/gallery npx expo start`

## Claude

`CLAUDE.md` has the rules, and `.claude/skills` has the skills for this repo.
