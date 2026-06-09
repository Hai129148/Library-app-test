# Feature-based source structure

This project is organized around the PRD and user stories so multiple developers can own work by business capability instead of editing one shared app folder.

Product references live in `docs/product/PRD.md` and `docs/product/User Stories.md`.

## Product modules

| Module | User stories | Source folder | Suggested owner |
| --- | --- | --- | --- |
| Authentication & session | US-01, US-02 | `src/features/auth` | Auth team |
| Self-registration | US-03 | `src/features/registration` | Account team |
| Catalog & search | US-04, US-05 | `src/features/catalog` | Catalog team |
| Borrow flow | US-06, US-07 | `src/features/borrow-flow` | Patron workflow team |
| Librarian approval | US-08, US-09 | `src/features/librarian-approval` | Librarian workflow team |
| Returns & fines | US-10, US-11 | `src/features/returns` | Returns team |

## Folder rules

- `src/app`: application composition, providers, route registry, and shell-level wiring.
- `src/features/<feature>`: feature-specific components, services, state, validation, and tests.
- `src/entities`: shared domain types and status constants from the PRD state machines.
- `src/shared`: reusable app infrastructure such as API adapters, hooks, constants, and UI primitives.
- `src/generated`: Power Apps/Dataverse generated models and services. Treat this folder as read-only and wrap it from feature services.

## Collaboration rules

- A feature team should expose its public surface through `src/features/<feature>/index.ts`.
- Cross-feature imports should go through feature index files or shared/entity modules, not through another feature's internal component paths.
- Dataverse calls should live in feature services and use `src/shared/api/dataverse.ts`, keeping generated service names out of UI components.
- PRD state-machine values should be imported from `src/entities/*` instead of being duplicated in feature code.
- Shared code belongs in `src/shared` only after at least two features need it.

## Implementation order

1. Auth/session guard because every protected route depends on it.
2. Catalog search and category pagination because borrow flow starts from book discovery.
3. Borrow request creation and quota checks.
4. Librarian approval/rejection.
5. Return and fine workflows.
