---
name: nestled-data
description: Collections, Firebase in the app and the memory database in tests, live queries, offline behaviour and the security rules checklist for Nestled. Use for any work on repositories, queries, mocks or Firestore.
---

# Nestled data

Never run a Firebase command from this machine. The CLI may be signed in to a work project.
Nestled is `nestled-d3ed5`. Spark plan only.

## The switch

- The app always uses Firebase. `src/library/database/database.ts` is `firestoreDatabase` and
  `src/library/auth/authClient.ts` is `firebaseAuthClient`.
- Jest always uses the memory versions. `jest.setup.ts` swaps both modules for `memoryDatabase` and
  `memoryAuthClient`. `dataSwitch.test.ts` checks the swap and that the app imports neither.
- Only `firestoreDatabase.ts` and `firebaseAuthClient.ts` may import `@react-native-firebase`.
- The interface is in `src/library/database/databaseTypes.ts`: `subscribeToQuery`,
  `subscribeToDocument`, `getDocument`, `setDocument`, `updateDocument`, `deleteDocument`,
  `runBatch` and `serverTime`.
- `src/library/database/__tests__/databaseContract.ts` is one set of tests for both versions.

## Rules the memory database enforces, the same as Firestore

- Filters are equality only. Sort in the repository.
- `undefined` values throw. Dates come back as `Date`. Objects are copied.
- A batch applies fully or not at all, and subscribers hear once.
- Local changes reach subscribers straight away. A missing document is `null`.

## Collections

| Collection | Fields |
| --- | --- |
| `families` | name, code, memberIds, monthlyBudgetPaise, monthParts, createdById, createdAt |
| `familyCodes` | familyId, familyName, createdByName. The id is the code |
| `familyMembers` | name, initials, color, familyId. The id is the user id |
| `groceryItems`, `groceryCategories` | the master list, read only, keeps `category-id` |
| `cartItems` | the list, with status, quantity (default 1), optional unit and memo |
| `inventoryItems` | the kitchen, with plenty (shown as Fine), low or out |
| `shoppingTrips` | familyId, shopperId, startedAt, finishedAt |
| `notes` | familyId, authorId, text, createdAt. Many per house, newest first, 40 letters |
| `moneyEntries` | familyId, title, amountPaise, paidById, owedPaise, spentAt, question, part, isUndone, boughtAt (online, shop or none), deliveryFeePaise |
| `settlements` | familyId, month, amountPaise, askedById, owesId, status. The id is `familyId_uniqueId`, many per month |
| `activity` | familyId, kind, actorId, text, detail, createdAt |

- Every house document has `familyId` and every query filters on it.
- `cartItems` and `inventoryItems` use the id `familyId` plus the normalised name, so both phones
  adding milk make one row. Do not strip Tamil or other letters.
- The app never writes the master list. Picking from it copies name and category into the house.
- Money is whole paise. Show it with `formatMoney` from `src/library/money/formatMoney.ts`.

## Live queries and offline

- `liveQueryOptions` joins a subscription to the query cache. One listener per query key.
- Screens show what the subscription gives. TanStack Query and Firestore's offline copy are caches.
- A write promise may not resolve until the server answers, so list actions never await it and
  never show a spinner. Use `onError` with `showMessage({ tone: 'failed' })`.
- Use batches, not transactions. Transactions fail offline.
- `createdAt` and `updatedAt` use `database.serverTime`.

## Mocks

`src/mocks` holds people, house, groceries, notes, money and activity with the same field names.
`seedMemoryDatabase.ts` loads them. Tests only: no mock arrays in features, nothing from
`src/mocks` in the app.

## Things that only break on a real server

- The membership listener uses `savedOnly`, so the house listeners start after the server has the
  member. Creating and joining also put the member in the query cache once the server has answered.
- A live query that gets permission denied tries again every second for five seconds
  (`liveQueryOptions`). Firestore errors become `AppError` in `firestoreErrors.ts`.
- Leaving and signing out call `stopLiveQueriesAbout` first. `useForgetWhatIsGone` in the root layout
  removes cached queries of a house or person that is gone. Never call `queryClient.clear()`.
- Every house query key must contain the `familyId`. That is how those two helpers find them.
- A stranger cannot read a full house, and a missing house reads as permission denied. Joining
  treats both as "This house is full".
- `houseItemId` encodes `/` and `%`, so a name with a slash is one document on both phones.
- Adding to the list merges and leaves out quantity, unit and memo unless they were given, and
  skips names the phone already has on the list.
- `needsSignal` turns a write the server never answers into a network error. Only leaving uses it.
- `memoryDatabase.setAccessRule` lets a test refuse a read or a write like the rules would.

## Security rules

`firestore.rules` is a copy of the published rules. Never change it here. Every new read or write
must be allowed by it. The points below are what the rules are expected to hold.

- Signed in people can read the master list. Nobody writes it from the app.
- `familyCodes`: get one at a time when signed in, never list. Members create, rename and delete.
- `families`: members read, and anyone signed in can read a house with one person. Create only
  with yourself as the only member. The only join update adds yourself to a house with one member
  and changes nothing else. Leaving removes only yourself.
- `familyMembers`: write only your own, with name, initials, color and familyId, for a house you
  are in after the batch. Members read.
- House collections: only members of that `familyId`.
- Notes: only the author edits or deletes, and only the text changes. 1 to 40 letters.
- Money entries: after creating, only `question` and `isUndone` change. So changing a bill is one
  batch that marks the old one undone and creates a new one with the old `spentAt`, and deleting
  marks it undone. Undone bills count nowhere.
- Settlements: the asker creates and takes back, the other person agrees, and an agreed one never
  changes. Either person can start, so `owesId` says who owes; old ones without it mean the other
  person than `askedById`. The balance counts every bill since the last agreed settlement, across
  months. Settlements are read with a list query.
- Activity: create only, with yourself as `actorId`.
- Everything else denied.
