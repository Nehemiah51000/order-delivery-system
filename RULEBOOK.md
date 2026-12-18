# RULEBOOK

Version 1.0. Base rules for every project. Product rules live in each project's ARCHITECTURE.md.

## 1. Workflow

- One feature, one step, one phase at a time.
- One commit per finished addition. Conventional style: feat, fix, chore, docs, test, refactor.
- Unfinished features stay switched off in config/features.ts.
- A new dependency needs a one-line note in the PR: why, size, maintenance.
  Prefer built-ins and a few lines of our own code over a library.

## 2. Code

- TypeScript strict. No `any`. Use `unknown` and narrow it.
- Feature folders with three layers: component, then hook, then service.
  Components never call a provider directly.
- One component per file. Files are kebab-case. Components are PascalCase.
  Hooks are `useThing`. Stores are `useThingStore`.
- Files stay under about 200 lines. Split a file that does two jobs.
- No barrel files (index.ts re-exports) across large folders.
- Comments: a short header on every file. TSDoc on public functions.
  Explain the why, not the what.

## 3. Money, time and data

- Money is whole units stored as integers. Format only at display.
- Timestamps are stored in UTC and shown in the user's local time.
- Every query is indexed. Every list is paginated. Batch writes where possible.

## 4. Security and providers

- Every server function validates its input and checks the caller's identity
  and role. Never trust the client.
- Secrets never reach client code. Only explicitly public variables ship.
- Outside services sit behind adapters in lib/. Swapping a provider means
  changing one adapter.
- Environment variables are checked once at startup in lib/env.ts, which
  fails with a message that says what to fix.

## 5. Mobile first and responsive

- Build at 360 px wide first, then scale up.
- Test every screen at 360, 390 and a desktop width.
- Touch targets are at least 48 by 48 px.
- Design tokens for colour, type and spacing. No raw values in components.
- No horizontal scrolling at 360 px.

## 6. Bundle size and low bandwidth

- Set first-load budgets after the first build gives a baseline.
  CI fails a pull request that goes over budget.
- No library for something that fits in a few lines.
- Images are sized for the screen, use
