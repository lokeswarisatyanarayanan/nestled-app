# Nestled

A household management app for families — shared grocery lists, home inventory tracking, and family messaging.

Built with Expo (bare workflow via prebuild), React Native, Firebase, and Zustand.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Expo SDK 55 + Expo Router v6 |
| Language | TypeScript (strict) |
| State | Zustand + Immer |
| Database | Firebase Firestore |
| Auth | Firebase Auth (`@react-native-firebase`) |
| Storage | `expo-secure-store` |
| Navigation | Expo Router (file-based) |
| Animations | React Native Reanimated 4 |
| Gestures | React Native Gesture Handler |

---

## Getting Started

### Prerequisites

- Node 20+
- Xcode (iOS) or Android Studio (Android)
- Firebase project with Firestore and Auth enabled

### Setup

```bash
npm install
```

Add your Firebase config files (gitignored — get from Firebase console → Project Settings → Your Apps):

```
src/library/firebase/configuration/GoogleService-Info.plist   # iOS
src/library/firebase/configuration/google-services.json       # Android
```

### Running

```bash
# Generate native projects (required after cloning or changing plugins/native deps)
npx expo prebuild --clean

# iOS
npx expo run:ios

# Android
npx expo run:android
```

### Other scripts

```bash
npm run lint          # ESLint check
npm run lint:fix      # ESLint auto-fix
npm run format        # Prettier format all files
```

---

## Architecture

Nestled follows **Clean Architecture** with the **Repository Pattern**. Every feature is self-contained and structured in four layers: Domain → Data → State → Hook/Screen.

```
feature/
├── domain/          # What the feature knows about (types, contracts)
│   ├── entities/    # TypeScript interfaces for domain objects
│   └── repository/  # Repository interface (IXxxRepository)
├── data/            # How the feature fetches data (Firestore implementation)
│   └── repository/  # Concrete repository implementation
├── state/           # Zustand slice (actions + state shape)
├── hook/            # React hook — the screen's only entry point to data
├── components/      # Feature-specific UI components
├── screen/          # Screen component(s)
└── index.ts         # Barrel export for the feature's public API
```

### Dependency rule

Dependencies only point **inward**:

```
Screen → Hook → State → Data → Domain
                                  ↑
                          nothing depends on this
```

- **Domain** has zero dependencies on anything else. It just defines interfaces.
- **Data** implements those interfaces against Firestore (or any backend).
- **State** (Zustand slice) calls the data layer and manages loading/error/data.
- **Hook** wraps the store — screens never import from `state/` directly.
- **Screen** only imports from the hook. It has no knowledge of Firestore, Zustand, or repositories.

Swapping out Firestore for a REST API means touching only `data/repository/`. Nothing else changes.

---

## Repository Pattern

Each feature defines a contract and an implementation separately.

**1. Repository interface** — `domain/repository/IXxxRepository.ts`

```typescript
export interface ICartRepository {
  getCartItems(familyId: string): Promise<CartItem[]>;
  addToCart(input: AddToCartInput): Promise<CartItem>;
  removeFromCart(itemId: string): Promise<void>;
}
```

**2. Concrete implementation** — `data/repository/XxxRepository.ts`

```typescript
export const cartRepository: ICartRepository = {
  async getCartItems(familyId) {
    const docs = await queryCollection<FirestoreCartItem>(COLLECTION, [
      queryHelpers.where('familyId', '==', familyId),
    ]);
    return docs.map(mapCartItem);
  },
};
```

Each implementation handles Firestore → domain type mapping. Firestore document types are private to the data layer — domain entities are never aware of them.

**3. Zustand slice calls the repository** — `state/slice.ts`

```typescript
fetchCartItems: async () => {
  set(state => { state.cart.isLoading = true; });
  try {
    const items = await cartRepository.getCartItems(get().cart.currentFamilyId);
    set(state => { state.cart.cartItems = items; });
  } catch (error) {
    set(state => { state.cart.error = error.message; });
  } finally {
    set(state => { state.cart.isLoading = false; });
  }
},
```

**4. Hook exposes a clean API to screens** — `hook/useXxx.ts`

```typescript
export function useCart() {
  const cartItems = useAppStore(state => state.cart.cartItems);
  const addToCart = useAppStore(state => state.cart.addToCart);
  return { cartItems, addToCart, ... };
}
```

---

## Folder Structure

```
nestled-app/
├── app/                              # Expo Router — navigation structure only
│   ├── _layout.tsx                   # Root layout (providers, font loading, hydration)
│   ├── index.tsx                     # Auth routing guard
│   ├── (tabs)/                       # Authenticated tab group
│   │   ├── _layout.tsx               # Tab bar config
│   │   ├── home/index.tsx            # → HomeScreen
│   │   ├── cart/index.tsx            # → CartScreen
│   │   ├── inventory/index.tsx       # → InventoryScreen
│   │   └── letters/index.tsx         # → LettersScreen
│   └── (unauthenticated)/            # Pre-auth screens
│       ├── _layout.tsx
│       ├── login.tsx                 # → LoginScreen
│       └── onboarding.tsx            # → OnboardingScreen
│
├── src/
│   ├── features/                     # One folder per product feature
│   │   ├── cart/                     # Shopping list
│   │   ├── home/                     # Grocery catalog
│   │   ├── inventory/                # Household inventory
│   │   ├── letters/                  # Family messages
│   │   ├── login/                    # Authentication
│   │   └── onboarding/               # First-run onboarding flow
│   │
│   ├── library/                      # Shared, feature-agnostic utilities
│   │   ├── design/                   # Design system
│   │   │   ├── components/           # Shared UI components
│   │   │   │   ├── Core/             # NestledButton, NestledText, NestledTextInput
│   │   │   │   ├── AppBar/           # Top bar with family selector
│   │   │   │   ├── Screen/           # Safe area wrapper
│   │   │   │   └── Tab/              # Custom tab bar components
│   │   │   ├── hooks/                # useTheme
│   │   │   ├── providers/            # ThemeProvider
│   │   │   └── theme/                # colors, typography, spacing, radius, shadows
│   │   ├── error/                    # AppError class, Result<T> type, error codes
│   │   ├── firebase/                 # Firestore client helpers
│   │   ├── state/                    # createStore wrapper, Zustand types
│   │   ├── storage/                  # expo-secure-store wrapper
│   │   └── toast/                    # showToast API + toast config
│   │
│   ├── navigation/                   # Route constants, useAppRouter
│   │
│   └── state/                        # Global app store composition
│       ├── useAppStore.ts            # The single Zustand store
│       ├── createSlices.ts           # Composes all feature slices into AppState
│       ├── appStateSlice.ts          # app.authenticated, app.onboarded flags
│       └── hydrate.ts                # Reads SecureStore → populates store on boot
│
├── assets/                           # Icons, images, fonts
├── plugins/                          # Custom Expo config plugins
│   └── withFmtFix.js                 # Patches Podfile for fmt/Xcode 15 compatibility
│
├── app.config.ts                     # Expo config (plugins, bundle IDs, Firebase paths)
├── tsconfig.json                     # TypeScript config (strict, path aliases)
├── eslint.config.cjs                 # ESLint flat config
└── .prettierrc                       # Prettier config
```

---

## Global State

All state lives in a single Zustand store (`useAppStore`) composed from per-feature slices.

```
useAppStore
├── app         → AppStateSlice     (authenticated, onboarded)
├── auth        → AuthSlice         (login form state, loading)
├── home        → HomeSlice         (grocery catalog, search, category filter)
├── cart        → CartSlice         (shopping list, members, suggested items)
├── inventory   → InventorySlice    (household items by room)
└── letters     → LettersSlice      (family messages)
```

**Defining a slice:**

```typescript
// src/features/xxx/state/slice.ts
import type { CreateSlice } from '@src/library/state';
import type { AppState } from '@src/state/createSlices';

export interface XxxSlice {
  items: Item[];
  isLoading: boolean;
  error: string | null;
  fetchItems: () => Promise<void>;
}

export const createXxxSlice: CreateSlice<XxxSlice, AppState> = set => ({
  items: [],
  isLoading: false,
  error: null,
  fetchItems: async () => { ... },
});
```

**Immer** is enabled globally via `createStore` — mutate state directly inside `set()`:

```typescript
set(state => {
  state.cart.cartItems.push(newItem);   // direct mutation — Immer handles immutability
});
```

---

## Firestore Client

`src/library/firebase/firestore/client.ts` exposes a thin typed wrapper around `@react-native-firebase/firestore`:

```typescript
getCollection<T>(path)                        // fetch all docs
getDocById<T>(path, id)                       // fetch single doc
queryCollection<T>(path, constraints)         // fetch with filters
addDocument<T>(path, data)                    // add doc, returns id
updateDocument(path, id, data)                // partial update
deleteDocument(path, id)                      // delete

queryHelpers.where(field, op, value)
queryHelpers.orderBy(field, direction)
queryHelpers.limit(n)
```

All return typed `WithId<T>` — domain type merged with Firestore `id`.

---

## Path Aliases

Defined in `tsconfig.json`:

```typescript
import { NestledButton } from '@components';            // src/library/design/components
import { useTheme } from '@library/design/hooks';       // src/library/design/hooks
import { useAppStore } from '@src/state';               // src/state
import { showToast } from '@src/library/toast';         // src/library/toast
import { cartRepository } from '@/features/cart/data';  // src/ root via @/
```

---

## Adding a New Feature

1. Create `src/features/<name>/` with the standard folder structure
2. Define entities in `domain/entities/`
3. Define the repository interface in `domain/repository/IXxxRepository.ts`
4. Implement it in `data/repository/XxxRepository.ts` using the Firestore client
5. Create the Zustand slice in `state/slice.ts`
6. Register the slice in `src/state/createSlices.ts` (add to `AppState` + `createSlices`)
7. Create `hook/useXxx.ts` — selects from store, exposes the screen's API
8. Build `screen/XxxScreen.tsx` — imports only from the hook
9. Add the route in `app/(tabs)/<name>/index.tsx`:
   ```typescript
   export { XxxScreen as default } from '@src/features/xxx/screen';
   ```
10. Export the public API from `index.ts`

---

## Design System

All shared UI components and tokens live in `src/library/design/`.

**Theme tokens:**

```typescript
import { useTheme } from '@library/design/hooks';

const { theme } = useTheme();
// theme.colors.primary
// theme.spacing.md
// theme.typography.body1
// theme.radius.md
// theme.shadows.card
```

**Core components:**

```typescript
import { NestledButton, NestledText, NestledTextInput } from '@components';

<NestledText variant="h2">Title</NestledText>
<NestledButton variant="solid" size="large" onPress={submit}>Submit</NestledButton>
<NestledTextInput label="Email" value={email} onChangeText={setEmail} />
```

---

## Feature Status

| Feature | Domain | Data (Firestore) | State | Screen |
|---|---|---|---|---|
| Home — grocery catalog | ✅ | ✅ | ✅ | ✅ |
| Cart — shopping list | ✅ | ✅ | ✅ | ✅ |
| Inventory | ✅ | stub (mock data) | ✅ | ✅ |
| Login / Auth | ✅ | stub (mock) | ✅ | ✅ |
| Onboarding | ✅ | static (no backend) | n/a | ✅ |
| Letters | ✅ | ✅ | ✅ | stub |
