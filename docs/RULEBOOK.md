# RULEBOOK

Version 1.1. Base rules for every project. Product rules live in each project's
`docs/ARCHITECTURE.md`. Every rule here is checkable. When a rule is wrong,
change it here first, and record the change in `docs/CHANGELOG.md`.

## 1. Workflow

- One feature, one step, one phase at a time.
- One commit per finished addition, in Conventional Commits style: `feat`,
  `fix`, `chore`, `docs`, `test`, `refactor`.
- Unfinished features stay switched off in `config/features.ts`.
- A new dependency needs a one-line note in the pull request: why, size and
  maintenance. Prefer built-ins and a few lines of our own code over a library.
- All documentation lives in `docs/`. The repository root holds configuration
  files and the root `README.md`, and nothing else.

## 2. Code

- TypeScript in strict mode. No `any`. Use `unknown` and narrow it.
- Feature folders with four layers: component, hook, service, and the adapter
  at the edge. Components never call a provider directly.
- `services/` holds business logic and is the only layer that calls adapters.
- `utils/` holds pure helper functions with no side effects.
- One component per file. Files are kebab-case. Components are PascalCase.
  Hooks are `useThing`. Stores are `useThingStore`. Services end in `Service`.
- Files stay under about 200 lines. Split a file that does two jobs.
- No barrel files (`index.ts` re-exports) across large folders.
- Comments: a short header on every file and TSDoc on public functions.
  Explain the why, not the what.

## 3. Money, time and data

- Money is whole units stored as integers. Format only at display.
- Timestamps are stored in UTC and shown in the user's local time.
- Every query is indexed. Every list is paginated. Batch writes where possible.
- Fetch only the columns a screen needs.

## 4. Security and providers

- Every server function validates its input and checks the caller's identity
  and role. Never trust the client.
- Secrets never reach client code. Only explicitly public variables ship.
- Outside services sit behind adapters in `lib/adapters/`. Swapping a provider
  means changing one adapter.
- Environment variables are checked once at startup in `lib/env.ts`, which
  fails with a message that says what to fix.
- Components never read `process.env`.

## 5. Mobile first and responsive

- Build at 360 px wide first, then scale up.
- Test every screen at 360, 390 and a desktop width.
- Touch targets are at least 48 by 48 px.
- Design tokens for colour, type and spacing. No raw values in components.
- No horizontal scrolling at 360 px.

## 6. Bundle size and low bandwidth

- Set first-load budgets after the first build gives a baseline. CI fails a
  pull request that goes over budget.
- No library for something that fits in a few lines.
- Images are sized for the screen, use modern formats with fallbacks, load
  lazily, and hold their space with placeholders so the layout does not jump.
- Heavy features load only on their own screen.
- Everyone gets the same features. Slow connections get lighter assets and
  clear loading states, never fewer features.

## 7. Accessibility

- WCAG 2.2 AA.
- An automated check runs in CI. Each new flow also gets a keyboard pass and a
  screen-reader pass.
- Colour never carries meaning alone. Focus is always visible.
- Every input has a label. Errors link to their fields. Text scales to 200 percent.
- Anything that moves can be paused, respects reduced motion, and announces
  changes through a live region.

## 8. Browsers

- An explicit browser list in `package.json`: the last two versions of Chrome,
  Edge, Firefox, Safari, Chrome for Android, iOS Safari and Samsung Internet.
- Compatibility lint flags APIs the target cannot run. CI builds against the target.
- Each feature is checked on a real low-end Android phone.

## 9. Interaction

- Every tap gives instant feedback.
- Writes appear at once and settle quietly. Failures show a clear retry.
- Every screen has loading (skeleton), empty, error and offline states.
- Destructive actions confirm or offer Undo.
- Forms validate as the user goes and never lose what was typed.
- Dialogs move focus in and return it on close.

## 10. Errors, tracing and monitoring

- Every failure is handled. No empty catch blocks, no unhandled promises, and
  no `console.log` in committed code. Use the logger.
- Expected failures (wrong input, no connection, limit reached) get a specific
  code and a helpful message.
- Unexpected failures (bugs) get a calm generic message plus a short reference
  code that support can look up.
- Every error has a code, a plain-English message, a severity, a flag for
  whether retrying can work, and a trace ID.
- Messages say what happened, then what to do next. No blame, no jargon.
- Users see friendly messages only. The full trace stays in our logs.
- All user-facing messages live in one catalogue keyed by error code.
  A test fails if a code has no message.
- Every user action that writes data gets a trace ID, created on the device
  and carried through every log line for that action.
- Logs are structured: one JSON object with level, event, trace ID and
  non-sensitive fields. Logs never hold personal data or secrets.
- Log retention: 30 days, then deleted.
- Error rate and slow pages are monitored. An alert goes by email when either
  passes its threshold.
- Error boundaries sit at app level and at each module.
- Background work retries with backoff up to a limit, then shows a visible state.

## 11. Testing

- Unit tests for logic that must not break: money, permissions, business rules.
- Each feature gets a manual check at 360 px on a low-end Android phone.

## 12. CI/CD

- On every push and pull request: frozen-lockfile install, lint, format check,
  type-check, test, build.
- Added as the project grows: bundle budgets, accessibility checks,
  performance checks.
- A preview deploy for every pull request. Production only from `main`.
- Secrets scanning on every push.

## 13. Definition of done

A feature is done when:

- It works at 360, 390 and desktop width.
- Loading, empty, error and offline states exist.
- Logic has tests.
- Keyboard and screen-reader checks pass.
- It is inside the bundle budget.
- Its files are commented and its docs are updated.
- Its feature switch is on, and the change is pushed.
- Every call that can fail shows a useful message and keeps the user's input.
- Errors carry a trace ID and are logged without personal data.

## 14. Guardrails

- LF line endings everywhere, enforced by `.gitattributes` and `.editorconfig`.
- Every pull request uses the checklist template.
- Lint rules enforce the layers, forbid unhandled promises and `console`, and
  block direct provider imports outside adapters.
- A pre-commit hook formats and lints staged files. CI checks formatting too.
