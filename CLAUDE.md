# Book Lending

Learning capstone: a library book lending app, built as part of a 3-month plan
(React, backend, PostgreSQL, AWS deployment). Right now: weeks 1-2, frontend only,
running on mocked data. Backend, database and deployment come later.

## Stack
- Frontend: React + TypeScript, Vite, pnpm (not npm)
- Linting/formatting: ESLint (+ Prettier if configured)
- Tests: Vitest + React Testing Library
- Later: Python/FastAPI or Node/NestJS, PostgreSQL, AWS

## Repo layout
- `frontend/` - React app
- `docs/` - `design.md` (screens and behavior), `components.md` (what is still to build)
- `backend/`, `infra/` - added in later weeks

## Commands (run inside `frontend/`)
- `pnpm install` - install dependencies
- `pnpm dev` - start dev server
- `pnpm test` - run tests in watch mode
- `pnpm test:run` - run tests once (for CI and pre-commit checks)
- `pnpm lint` - run ESLint
- `pnpm format` - format code with Prettier
- `pnpm format:check` - check formatting without changing files
- `pnpm build` - production build

## Domain
- Book (title) vs Copy (physical item): a book can have many copies
- Types: `Book`, `Author`, `Copy`, `Loan`, `User`
- Roles: `member` and `librarian`
- Copy status: `available` or `borrowed` only. "Returned" is an event on a Loan (`returnedAt`), not a status. "Overdue" is derived, never stored. Full rules in `docs/design.md` (Business rules). Reservations are out of scope for now

## Design
- UI design reference: `docs/design.md` (screens, colors, status pill styles, behavior). Follow it when building screens.
- Components still to build and reuse notes: `docs/components.md`
- The design is a visual mockup only. Data is sample data, and loan rules are not decided yet.

## Conventions
- TypeScript strict mode; shared domain types live in `src/types`
- All data access goes through `src/api/` (mocked now, real API later), so
  components never know whether data is fake or real
- Auth is mocked for now: hard-coded users, auth Context, `ProtectedRoute` guard.
  No real passwords or tokens in the frontend
- Plain CSS with CSS Modules (`Component.module.css`); global tokens and base styles in `src/index.css`; no state-management or data-fetching libraries yet (hooks + Context)
- File names: `PascalCase` for components (`BookCard.tsx`, `BookCard.module.css`, `BookCard.test.tsx`), `useThing.ts` for hooks, `camelCase` for everything else (`loanStatus.ts`, `bookCopy.ts`)
- Keep structure simple; move to feature folders only when a folder gets crowded
- Never commit secrets; `.env` is gitignored, use `.env.example`
- Before editing a file you may be changing, re-read it and make small edits. Don't overwrite whole files.

## How to work with me
- I am learning React and come from Angular. Explain new concepts briefly and
  relate them to Angular where useful (services -> hooks/context, RxJS -> state
  and data fetching).
- Act as a tutor and reviewer. Prefer hints, explanations and code review over
  writing whole features for me. Write full code only when I ask.
- Review my changes before each commit and point out problems.
- At the end of each review, list what you flagged in the chat, so I can log what I fixed.
- Keep scope small: no payments, file uploads or real-time features.
