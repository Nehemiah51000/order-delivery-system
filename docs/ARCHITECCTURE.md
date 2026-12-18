# Architecture

How the code is organised, how data flows, and why. Base rules live in
`RULEBOOK.md`. This file holds the product's own decisions.

## 1. Folder structure

```
app/            Routes and layouts only. Pages stay thin.
components/
  ui/           Primitives: buttons, inputs, pills, cards, steppers. No business logic.
  features/     Business components: order cards, cart summary, status stepper.
  layouts/      Headers, page frames, bottom sheets.
features/       Feature folders, one per feature (see section 2).
hooks/          Shared hooks used by more than one feature.
stores/         Shared client state (for example the active tenant).
services/       Business logic. The only layer that calls adapters.
lib/
  adapters/     One adapter per outside service (database, payments, messaging).
  errors/       Error codes and the message catalogue.
  env.ts        Environment variables, checked at startup.
  logger.ts     Structured logger with trace IDs.
utils/          Pure helper functions.
config/
  features.ts   Feature switches.
  tenant.ts     Defaults for a business (name, units, labels, zones).
docs/           All documentation.
```

## 2. Layers

Each feature has the same four layers, and each layer may only call the one
below it:

1. **Component** renders and handles user events. It has no logic.
2. **Hook** connects a component to data and state.
3. **Service** holds the business rules and calls adapters.
4. **Adapter** talks to one outside service. It translates that service's
   errors into our error codes.

A component never calls an adapter directly. Lint rules enforce this.

## 3. Data flow

_To be written when the first feature is built. It will show the path of a
single write, from tap to database, with the trace ID carried through._

## 4. Tenancy

_To be written before the first tenant's data is stored. It will cover how one
business's data is kept apart from another's, and how row-level security is
set up._

## 5. Product decisions

| Decision   | Choice                                         | Reason                                                                  |
| ---------- | ---------------------------------------------- | ----------------------------------------------------------------------- |
| Backend    | Supabase (Postgres, auth, storage)             | Relational data fits our tables. Row-level security protects tenants.   |
| Payments   | Paystack                                       | Friendly to Kenyan small businesses. Supports KES and other currencies. |
| Money      | Whole units stored as integers                 | No rounding errors in totals.                                           |
| Website    | Separate project, integrated later             | Not every business has a website. The platform works without one.       |
| Categories | One per product now, many later                | Simpler start. A migration makes it many.                               |
| Search     | Appears automatically above 20 products        | Helps large catalogues without cluttering small ones.                   |
| Banners    | Rotate, pause on touch, respect reduced motion | Shows offers without slowing the page.                                  |
| Variants   | Stock tracked per variant (colour, size)       | Wool sellers run out of colours, not designs.                           |
| Units      | Set per business (designs, litres, portions)   | One product works for food, milk and wool.                              |

## 6. Feature switches

Features are switched on or off per business in `config/features.ts`. A
feature that is not ready stays off. The switches are: categories, search,
featured products, banner rotation, riders, and cash on delivery.

## 7. Decisions still open

- Data flow and tenancy details (sections 3 and 4).
- Whether the storefront link uses a subdomain or a path per business.
