---
name: nestled-architecture
description: Layers, folders, import rules and naming in the Nestled app. Use before adding, moving or reviewing any file in app/ or src/.
---

# Nestled architecture

## Layers, imports only go downwards

```
app/                     routes only, each file re-exports a screen
src/features/<name>      one product area
src/library/<name>       shared code that knows nothing about a feature
src/mocks                sample data for tests only
src/development          panel and gallery, development builds only
```

- app imports features. Features import library. Library imports neither.
- Features do not import each other. The one exception is `src/features/home`, which may import
  the `index.ts` of groceries, notes, money and house. Nothing imports home.
- When a feature needs the other person's name or face, read `usePeople()` from
  `src/library/session/usePeople.ts`. `app/_layout.tsx` fills the session from account and house.
- Enforced in `eslint.config.cjs` with `import/no-restricted-paths` and `import/no-cycle`.

## Inside a feature, only the folders it needs

```
domain/                  types and rules, plain TypeScript, no React
data/                    one repository per collection, plus batches that touch more than one
query/                   keys, query options, mutations
screens/<screenName>/    the screen, one hook for it (useXScreen.ts), components/ only it uses
components/              shared by two or more screens of this feature
index.ts                 the only door other code may use
```

Who owns what:

- `groceries`: the Shopping tab (To get and Kitchen side by side), item, edit kitchen, the add page, master list, shopping trip, pick your regulars.
  Routes: pages with tabs live under `app/(tabs)/<tab>/`, sheets under `app/(sheets)`, and only the shop and the add page under `app/(house)`, with no tabs.
  It exports `AddToListField` for Home and `useShopFinish` for the Finish screen. `data/groceryWrites.ts` holds the
  batches that touch more than one collection.
- `money`: bills, who owes whom, splitting, settling. It also owns the month plan: the monthly budget and its parts, read and written on the house document.
- `notes`: many notes per house, `TapeNote`, and the Notes, write and edit screens.
- `home`: the Home tab, the Notes tab wrapper (the "I will get it" offer needs groceries), the
  Finish screen (groceries and money together) and first time. It mixes the others.
- `house`: create, join, invite, settings. `account`: sign in, sign up, reset. `onboarding`: welcome, tour.

## TanStack Query or Zustand

- Anything from the database or auth is a query built with `liveQueryOptions`
  (`src/library/query/liveQueryOptions.ts`) and read with `useQuery(xQueryOptions(familyId))`.
- Zustand holds client state only, such as the onboarded flag.
- Form state stays in the screen hook.

## Naming and style

- No code comments. Full names, no shorthand. Small files.
- Screens hold no logic: the screen hook returns everything the screen shows and every handler.
- Component files are PascalCase. One `StyleSheet.create` at the bottom of each file.
- One alias: `@/` for `src`, plus `@assets`. `index.ts` only at the top of a feature.
- Navigation happens in the screen hook with `useRouter()` and a string route.
