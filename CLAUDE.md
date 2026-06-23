@AGENTS.md

# Doko

A mobile e-commerce app built with Expo SDK 56 + React Native + TypeScript. Users can browse products, search with natural language, manage a shopping cart, and complete checkout.

## Tech Stack

- **Framework**: Expo SDK 56 (`expo-router` for file-based routing)
- **Language**: TypeScript (strict mode)
- **UI**: React Native + `expo-linear-gradient`, `expo-blur`, `@expo/vector-icons` (Ionicons)
- **State Management**: Zustand v5
- **Navigation**: Expo Router (file-based, Stack navigator)

## Project Structure

```
app/                  # Expo Router pages
  _layout.tsx         # Root layout (Stack)
  index.tsx           # Welcome / landing screen
  (auth)/             # Auth flow group
    _layout.tsx
    login.tsx         # Login / signup screen
  (main)/             # Main app group
    _layout.tsx
    index.tsx         # Home screen (search + suggestions)
    results.tsx       # Search results list
    product/[id].tsx  # Product detail
    cart.tsx          # Shopping cart
    checkout.tsx      # Checkout (address + payment)
    order-confirm.tsx # Order confirmation
components/           # Reusable components
  ui/                 # Generic UI primitives (Button, Input, Card, GlassCard, GradientOrb)
  SearchBar.tsx       # Search input bar
  ProductCard.tsx     # Product list card
  CartItem.tsx        # Cart item row
constants/            # Design tokens
  colors.ts           # Color palette
  typography.ts       # Text styles
data/
  mockProducts.ts     # Mock product data + search function
store/                # Zustand stores
  authStore.ts        # Auth state (login/signup/logout)
  cartStore.ts        # Cart state (add/remove/quantity/total)
  searchStore.ts      # Search state (query/results)
types/
  index.ts            # Shared TypeScript types (Product, CartItem, Order, User)
```

## Commands

```bash
npm start        # Start Expo dev server
npm run android  # Start on Android
npm run ios      # Start on iOS
npm run web      # Start on web
```

## Key Conventions

- **Routing**: File-based via `expo-router`. Route groups `(auth)` and `(main)` separate auth and main flows.
- **State**: All global state lives in Zustand stores under `store/`. No Redux, no Context API.
- **Styling**: Inline `StyleSheet.create()` per component. Design tokens in `constants/`.
- **UI language**: Interface text is in Traditional Chinese (zh-TW). Product names are in English.
- **Data**: Currently uses mock data (`data/mockProducts.ts`). Search is a simple local string match.
- **Auth**: Mock auth only (no backend). Login/signup stores user info in Zustand memory.
- **No tests** currently configured.
