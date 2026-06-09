# Branching guide

`main` is the stable integration branch. It should contain the product documents, architecture baseline, generated Dataverse client, shared domain constants, and feature boundaries that new work branches from.

Use `docs/development/task-breakdown.md` to pick a task, branch name, target folder, and acceptance checklist before starting implementation.

## Branch naming

Use short names that include the module and user story when possible:

- `feature/auth-us01-login`
- `feature/catalog-us04-search`
- `feature/borrow-us06-request`
- `feature/librarian-us08-approval`
- `feature/returns-us11-fines`
- `fix/catalog-pagination`

## Pull request checklist

- The branch was created from the latest `main`.
- The change mostly stays inside the owning `src/features/<feature>` folder.
- Shared code was added only when at least two features need it.
- UI components do not import directly from `src/generated`; feature services wrap generated Dataverse services.
- Status codes come from `src/entities/*`, not duplicated literals in components.
- `npm run lint` passes.
- `npm run build` passes.

## Ownership map

| Area | Folder | Stories |
| --- | --- | --- |
| Auth | `src/features/auth` | US-01, US-02 |
| Registration | `src/features/registration` | US-03 |
| Catalog | `src/features/catalog` | US-04, US-05 |
| Borrow flow | `src/features/borrow-flow` | US-06, US-07 |
| Librarian approval | `src/features/librarian-approval` | US-08, US-09 |
| Returns | `src/features/returns` | US-10, US-11 |

## Merge rule

Do not merge a feature branch into `main` while another feature branch is broken locally. `main` should remain buildable so the next developer can start from a clean base.
