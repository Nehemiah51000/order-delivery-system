# Changelog

All notable changes to this project are recorded here. Each entry names the
change and, where it matters, the reason for it. The newest entries are at the
top.

Format follows the idea of Keep a Changelog. Versions follow the rulebook:
when a base rule changes, the rulebook version changes with it.

## [Unreleased]

### Added

- `docs/RULEBOOK.md` version 1.1: docs layout, service layer, monitoring and
  log retention rules.
- `docs/ARCHITECTURE.md` skeleton: folder structure, layers, product decisions
  and feature switches.
- `docs/USER_GUIDE.md` skeleton: owner and staff sections, to fill as features ship.
- `docs/CHANGELOG.md`.
- Root `README.md`: setup, environment variables, scripts and contribution steps.

### Changed

- Documentation moved into `docs/`. Only the root `README.md` stays at the root.

### Decisions

- Backend: Supabase.
- Payments: Paystack, in KES.
- Money stored as whole units.
- Website is a separate project, integrated later.
