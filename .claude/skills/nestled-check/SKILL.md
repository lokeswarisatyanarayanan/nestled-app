---
name: nestled-check
description: The checks to run before calling Nestled work done: type check, lint, tests, the search list and the two phone test. Use at the end of any change.
---

# Checking Nestled work

Run from the repository root.

```bash
npm run typecheck
npm run lint
npm test
```

All three must be clean, with no new warnings.

## Searches that must find nothing in src and app

```bash
grep -rnE "MaterialCommunityIcons|Feather|assets/icons|assets/images|user-1|default-family|Nila's Family|Roommates" src app
grep -rn "@react-native-firebase" src app | grep -v "firestoreDatabase.ts\|firebaseAuthClient.ts"
grep -rnE "EXPO_PUBLIC_DATA_SOURCE|startMocks|dataSource" src app
```

## In the app

- `npx expo start`, then open the app. It always uses Firebase, so it needs a signal to sign in.
- Long press the house name on Home for the development panel, which opens the gallery.
- Each picture in `design/screens` should be reachable and match.
- Native changes (a new native package, icons, splash) need `npx expo run:ios` again.

## Two phones

1. Sign up on both, create a house on one, join with the code on the other.
2. Add something on one phone and see it on the other.
3. Go to the shop on one, tick things, watch them on the other.
4. Put one phone in airplane mode, tick three things, reconnect, and check the other catches up.
5. Finish the shop, check the kitchen shows Fine, log the total, and check the balance on both.
6. Leave a bill unpaid, wait for the next month, and check it is still owed on both.

## Never

- Never run Firebase commands or deploy rules from this machine.
- Never commit or push without being asked.
