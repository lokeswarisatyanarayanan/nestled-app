---
name: Nestled App Project Context
description: What Nestled is, its stack and architecture, and where the rules live
type: project
---

Nestled is a two person house app: one shared list, the kitchen, notes on the board and money.
It is for two people, not a product for many houses.

## Stack

- Expo SDK 58, React Native 0.88, TypeScript strict, expo-router
- TanStack Query for anything from the database, Zustand for client state only
- React Native Firebase 27 behind a switch. Firebase project: `nestled-d3ed5`
- Jest with jest-expo and React Native Testing Library

## How it is built

- Mock data by default. `EXPO_PUBLIC_DATA_SOURCE=firebase` switches to Firebase.
- Features: onboarding, account, house, groceries, notes, money, home.
- The design is paper and ink: `design/design-source.html` and `design/screens`.
- Rules and detail are in `CLAUDE.md` and `.claude/skills`.

## Not done yet

- Firebase: security rules, emulator tests and the two phone test.
- Never run Firebase commands on this machine. The CLI may be signed in to a work project.
