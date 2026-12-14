# Book Lending

A library book lending app, built as a learning project. Members browse the catalog and borrow books; librarians manage the catalog.

Right now it is **frontend only, running on mocked data**. The backend, database (PostgreSQL) and deployment (AWS) come later.

## Status

Working:
- Login with two demo roles (member and librarian)
- Catalog with book cards, search, genre filter, "Available only" filter and pagination
- Role-aware actions on the cards (Borrow or Unavailable for members, Edit and Delete for librarians)
- My loans (members only): a table of current loans with due dates and a status (due in N days, due today, overdue by N days)

Next:
- Catalog no-results view
- Book details
- Add, edit and delete a book

The "Edit", "Delete", "Add a book" and "Borrow" buttons are in place but do nothing yet.

## Getting started

The frontend uses [pnpm](https://pnpm.io) (not npm). Run these inside `frontend/`:

```bash
pnpm install
pnpm dev
```

| Command | What it does |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm test` | Run the tests in watch mode (Vitest and React Testing Library) |
| `pnpm test:run` | Run the tests once and exit |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format the code with Prettier |
| `pnpm format:check` | Check formatting without changing files |
| `pnpm build` | Type-check and make a production build |

## Demo accounts

Login is mocked, with one member and one librarian. The accounts are in `frontend/src/api/auth.ts`. Reloading the page signs you out, because the session is only kept in memory.

## Project layout

- `frontend/` - the React app
- `docs/` - [design.md](docs/design.md) (screens, look and behavior) and [components.md](docs/components.md) (what is still to build)
- `backend/` and `infra/` - added in later weeks

All data goes through `frontend/src/api/`, which is mocked now and will call the real API later, so components don't know whether the data is fake or real.

## Tech stack

React, TypeScript, Vite, React Router, Vitest and React Testing Library, plain CSS with CSS Modules.
