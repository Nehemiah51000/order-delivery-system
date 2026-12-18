# Project

A mobile-first order and delivery platform for small businesses. One codebase,
configured per company, so each business gets its own catalogue, zones,
staff and branding without a separate build.

The first tenant is The Yarn Muse, a wool business. A food business is the
second.

## Status

Early build. See CHANGELOG.md for what has shipped and docs/ for the plan.

## Documentation

- RULEBOOK.md: the rules every change follows. Read this first.
- ARCHITECTURE.md: folders, layers, data flow, and product decisions.
- USER_GUIDE.md: how owners and staff use the system.
- CHANGELOG.md: what changed and when.

## Requirements

- Node.js: the version in .nvmrc.
- pnpm: the version pinned in package.json (packageManager).

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in the values, see below
pnpm dev
```

Open http://localhost:3000.

## Environment variables

The app checks these once at startup (lib/env.ts) and stops with a message
naming anything missing.

| Variable                  | Used for                    | Public |
| ------------------------- | --------------------------- | ------ |
| NEXT_PUBLIC_APP_URL       | Base address of the app     | Yes    |
| SUPABASE_URL              | Database and auth           | Yes    |
| SUPABASE_ANON_KEY         | Client-side database access | Yes    |
| SUPABASE_SERVICE_ROLE_KEY | Server-only admin tasks     | No     |
| PAYSTACK_SECRET_KEY       | Payments (server only)      | No     |
| PAYSTACK_WEBHOOK_SECRET   | Verifying payment callbacks | No     |

Never commit .env files. Only NEXT*PUBLIC* variables reach the browser.

## Scripts

| Command        | What it does                                        |
| -------------- | --------------------------------------------------- |
| pnpm dev       | Starts the app locally                              |
| pnpm build     | Builds for production                               |
| pnpm start     | Runs the production build                           |
| pnpm lint      | Runs ESLint                                         |
| pnpm format    | Checks formatting with Prettier                     |
| pnpm typecheck | Runs the TypeScript compiler without emitting files |
| pnpm test      | Runs unit tests with Vitest                         |

## Contributing

Follow RULEBOOK.md. Each change is one commit in Conventional Commits style,
for example `feat: add category filter to catalogue`. Open a pull request, and
the checklist in the template must be complete before merging.
