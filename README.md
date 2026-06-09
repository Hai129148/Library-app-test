# Library Management Web App

React, TypeScript, Vite, and Power Apps Code Apps project for the Library Management System described in the product documents.

## Product references

- PRD: `docs/product/PRD.md`
- User stories: `docs/product/User Stories.md`
- Source architecture: `docs/architecture/feature-structure.md`
- Branching guide: `docs/development/branching.md`
- Dev task breakdown: `docs/development/task-breakdown.md`

## Source layout

```text
src/
  app/          App composition, providers, route registry, shell wiring
  entities/     Shared domain types and PRD status constants
  features/     Business modules owned by feature teams
  generated/    Power Apps/Dataverse generated code; treat as read-only
  shared/       Reusable API adapters, hooks, constants, and UI components
```

Feature folders map directly to the PRD/user-story modules:

- `src/features/auth`: login, session restore, route guarding
- `src/features/registration`: patron self-registration
- `src/features/catalog`: book search, category filters, pagination
- `src/features/borrow-flow`: book detail and borrow request workflow
- `src/features/librarian-approval`: approval and rejection workflow
- `src/features/returns`: return lookup, fines, and completion workflow

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Team workflow

Use `main` as the stable integration branch. Developers should branch from the latest `main`, work inside the owning feature folder, and open a pull request back into `main` after `npm run lint` and `npm run build` pass.
