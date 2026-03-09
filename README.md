# SNAP! — Card Game

A React single-page application that implements a SNAP card game using the [Deck of Cards API](https://deckofcardsapi.com). Draw cards one at a time — when two consecutive cards share the same value or suit, it's a SNAP. The game tracks match statistics, displays probability of the next match, and plays synthesized sound effects.

## Tech Stack

- **React 19** — UI framework
- **Vite 7** — Build tool and dev server (with SWC plugin for fast JSX transforms)
- **Tailwind CSS 4** — Utility-first styling (integrated via `@tailwindcss/vite`)
- **ESLint 9** — Linting (react-hooks + react-refresh plugins)
- **Web Audio API** — Programmatic sound synthesis (no audio files)

No additional runtime dependencies beyond React and ReactDOM.

## Getting Started

```bash
npm install
npm run dev       # Start dev server with HMR (http://localhost:5173)
```

Other scripts:

```bash
npm run build     # Production build to dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Testing

The project uses **Vitest** with **React Testing Library** (jsdom environment). 60 tests across 9 suites cover utilities, API layer, all components, and custom hooks.

```bash
npm run test      # Run tests in watch mode
npm run test:run  # Run tests once (CI-friendly)
```

## Architecture

### Data Fetching

All HTTP calls use the native **`fetch` API** — no Axios or other libraries. The API service layer (`src/api/deckApi.js`) exports thin async wrappers around two Deck of Cards API endpoints:

1. `createDeck()` — creates and shuffles a new 52-card deck
2. `drawAllCards(deckId)` — draws all 52 cards in a single request

Both calls happen **only once during initialization**. After that, no further network requests are made — card data is stored in memory and card images are served from the browser cache (preloaded via `preloadImages()`). This means gameplay is fully offline after the initial load.

### State Management

The app uses **local state only** — no Context, Redux, or other state libraries. All game state lives in a single custom hook, `useDeck()`, which owns:

- The full deck of cards (`allCards` array)
- A `currentIndex` pointer that increments on each draw
- Match counters (`valueMatches`, `suitMatches`)
- Loading/error states
- The last comparison result

Derived values (`currentCard`, `previousCard`, `remaining`, `isGameOver`, `probability`) are computed from this core state using `useMemo` to avoid redundant recalculation.

There is no lifted state or shared context because the entire game state flows from a single source (`useDeck`) consumed by a single parent (`App`).

### Component Communication

Communication is **strictly top-down via props**. `App.jsx` calls `useDeck()`, destructures the returned state, and passes individual values down to presentational child components:

```
App (owns all state via useDeck hook)
├── CardComparison ← previousCard, currentCard
│   └── Card ← card, label
├── SnapMessage ← valueMatch, suitMatch, cardsDrawn
├── DrawButton ← onDraw, onNewGame, loading, disabled, isGameOver
└── GameStats ← valueMatches, suitMatches, cardsDrawn, remaining, probability
```

No child-to-parent communication beyond callback props (`onDraw`, `onNewGame`). No sibling communication. No event bus or pub/sub patterns.

A separate `useGameSounds()` hook observes state transitions (via `useRef` + `useEffect`) to trigger sound effects without coupling sound logic into the game state hook.

### Key Architectural Decisions

- **Fetch all 52 cards upfront** rather than one-per-draw. This eliminates network latency during gameplay and makes the draw action synchronous. The trade-off is a slightly longer initial load (~1-2s for API call + image preloading), but it guarantees instant card reveals throughout the game.

- **Single custom hook for all game logic** (`useDeck`). Keeps the state machine in one place instead of scattering it across components. Components remain purely presentational.

- **No state management library**. The game state is simple (a few scalars + one array) and consumed by a single component tree — Context or Redux would add complexity with no benefit.

- **Web Audio API for sounds** instead of audio files. Eliminates asset loading, keeps the bundle small, and allows precise timing control. The downside is less realistic sound design, but for simple UI feedback (pops, chimes) it works well.

- **`React.memo` on stable components** (`Card`, `GameStats`, `DrawButton`) to skip re-renders when props haven't changed. `SnapMessage` is intentionally not memoized — it uses key-based remounting to restart CSS animations on consecutive matches.

### Trade-offs

| Decision | Benefit | Cost |
|---|---|---|
| Prefetch all cards | Zero latency during gameplay | Longer initial load; entire deck in memory |
| Native `fetch` | No extra dependency; smaller bundle | No built-in retries, interceptors, or request cancellation |
| Local state only | Simple, easy to trace data flow | Would need refactoring if the app grew (e.g., multiplayer, settings) |
| Synthesized audio | No audio files to load/host | Sounds are basic; limited to what oscillators can produce |
| Image preloading | Cards appear instantly when drawn | All 52 images downloaded upfront (~2MB); wasted bandwidth if user quits early |
