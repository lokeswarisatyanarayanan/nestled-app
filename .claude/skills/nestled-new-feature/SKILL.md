---
name: nestled-new-feature
description: Steps to add a feature or a screen to Nestled, copying the notes and home features. Use when asked to build something new in the app.
---

# Adding a feature or a screen

Read `nestled-architecture` first. Copy the shape of `src/features/notes` (data and queries) and
`src/features/home/screens/writeNote` (a screen with its hook).

1. Open the picture in `design/screens` and the matching `screen()` entry in
   `design/design-source.html`. Copy, sizes and behaviour come from there.
2. `domain/`: the type and its pure rules, with a test in `domain/__tests__/x.test.ts`.
   Example: `src/features/notes/domain/note.ts`.
3. `data/`: a repository on `database` from `src/library/database/database.ts`. Map stored
   documents to domain types here. Timestamps use `database.serverTime`. Writes to more than one
   document use `database.runBatch`. Example: `src/features/notes/data/notesRepository.ts`.
4. `query/`: keys that include `familyId`, then `xQueryOptions(familyId)` built with
   `liveQueryOptions`, then mutations with `onError` showing a failed message.
   Example: `src/features/notes/query/notesQueryOptions.ts`.
5. `screens/<name>/`: `useXScreen.ts` returns what the screen shows and its handlers.
   `XScreen.tsx` only lays out library components.
   Example: `src/features/home/screens/writeNote`.
6. Export the screen from the feature's `index.ts` and add a one line route file in `app/`:
   `export { XScreen as default } from '@/features/<name>';`
7. Add sample documents for tests in `src/mocks` and seed them in `src/mocks/seedMemoryDatabase.ts`.
   Check every read and write against `firestore.rules`.
8. If the feature writes something the other person should hear about, add it to the same batch
   with `addActivityToBatch` from `src/library/activity/activityWrites.ts`.
9. Run the checks in `nestled-check`.

A new shared component goes in `src/library/design/components/<group>` and gets an entry in the
gallery under `src/development/gallery/sections`.
