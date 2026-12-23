---
name: Nestled App Project Context
description: Tech stack, architecture, Firestore category/item structure, and prototype.html design system details
type: project
---

Nestled is a household management app for couples — shared grocery lists, home inventory, bills tracking, family messaging.

**Why:** Building toward a polished product; prototype.html is used to iterate on UX quickly before building in RN.

**How to apply:** When making changes to prototype.html or the RN app, respect the Clean Architecture layers and the editorial design direction.

## Tech Stack
- Expo SDK 55 + Expo Router v6, React Native, TypeScript (strict)
- Zustand + Immer for state
- Firebase Firestore + Auth (@react-native-firebase)
- Firebase project: `nestled-d3ed5`, API key: `AIzaSyDoQ7TeL-8GL1HQvg3pLgKNFBJkLFvoMGw`

## Firestore Collections
- `groceryCategories` (9 docs): Farm, Home, Paws, Pantry, Cleaning, Instant Food, Hygiene, Fruits and Vegetables, Drinks
  - All have `emoji` field EXCEPT "Fruits and Vegetables" (use 🥬 as JS fallback)
  - Slugs: dairy-meat-and-fresh-foods, kitchen-and-home-essentials, pet-care, pantry-staples-and-dry-goods, household-cleaning-and-maintenance, condiments-and-ready-to-eat, personal-care-and-health, fresh-produce-and-fruits, beverages-and-drinks
- `groceryItems` (~120 docs): have `emoji` field (patched via prototype Patch Emojis button), field `category-id` (hyphenated, maps to category doc ID)

## prototype.html Design System
- Single-file: `/Users/sindhu/Documents/PersonalProjects/nestled-app/prototype.html`
- Theme: "Quiet Warmth" — `--bg: #F5F0E8`, `--primary: #1E4A2C`, `--accent: #C0501F`
- Fonts: Fraunces (serif italic, display/hero moments only) + DM Sans (body)
- Grid: 3-column emoji tile grocery grid
- Key animations: spring-in (stagger on filter), badge-bump, check-bloom (cart item), emoji particle (add-to-cart flies to FAB)
- Cart FAB: pill shape with count inside
- DB Inspector below device: "Patch Emojis" button patches Firestore with emoji fields; "Fetch & Split" shows raw data

## User Preferences for Prototype
- Mobile-first (touch, no hover interactions)
- Whole card tappable for add-to-cart (not just a small button)
- Editorial feel: big Fraunces italic for titles ("The List"), eyebrow labels in uppercase
- "Running low" need strip on home screen (quick-add tiles from inventory)
- Spring physics on all touch interactions
