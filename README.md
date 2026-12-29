# Nestled

A house app for two people. One shopping list, the kitchen, notes and money, on both phones.

![Welcome, Home, Kitchen and Notes](docs/case-study/screens.jpg)

I made it for my husband and me. We started with Eternal Sunshine of the Spotless Mind, so the
app borrows from the film: notes are on cassette tapes, and bills are typed on a payphone.

## What it does

| | |
| --- | --- |
| Shopping | One list on both phones |
| Kitchen | What is fine, low or out. Low and out go on the list |
| Notes | Short notes to each other |
| Money | Who paid, who owes, and settling up |
| Receipts | Fills in a bill from a screenshot or a photo, on the phone |

## Read more

- [Case study](docs/case-study.md): the design work, what went wrong and what changed
- [How it works](docs/how-it-works.md): structure, data, tests and tools
- [Design files](design): every screen and the design system

## Run it

```bash
npm install
npx expo run:ios
```

Use `npx expo run:android` for Android. After the first build, `npx expo start` is enough unless a
native package, the icon or the splash changes.

```bash
npm run typecheck
npm run lint
npm test
```

## Built with

Expo 58, React Native 0.88, TypeScript, TanStack Query, Firebase, Reanimated and Jest.
