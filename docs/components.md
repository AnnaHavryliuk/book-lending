# Components

Guidance for building React components. The screens and behavior are in `docs/design.md`; the code is the source of truth for anything already built, so this file only lists what is still to do and decisions that are not obvious from the code.

Keep the component count small; extract a component when the same markup or logic is needed a second time.

## Not built yet
- No-results view on the catalog: a message "No books match ..." and a "Clear search and filters" button, with no pagination (see `design.md`). Shown when the request succeeds with `total` 0. The button removes `search`, `genre`, `availableOnly` and `page` from the URL in one `updateParams` call. `CatalogFilters` keeps the typed search text in its own state, so after clearing, remount it with a `key` (or it keeps showing the old text). Start as a small block inside `CatalogPage`; extract a component only if it is needed elsewhere (for example on My loans).
- `CopiesTable`: the copies of one book on the Book details screen (copy, status, due back). It takes a `showBorrower` prop that the page sets for librarians, which adds the "Borrowed by" column, and an optional `onReturn` callback that adds the "Mark returned" button per borrowed copy. It stays a plain display component with no role check inside.
- `BookForm`: shared by the Add and Edit pages. Uses `FormField`.
- `ConfirmDialog`: the delete confirmation.
- Pages: `BookDetailsPage` (role-aware and availability-aware), `AddBookPage`, `EditBookPage`.

## Reuse planned for built components
- `BookActions` is also used on the Book details page. A `layout`/size prop (or the parent's CSS) handles full-width buttons on a card versus inline buttons on the details page.
- `BookCover` is also used on the Book details page, at a larger size.
- `StatusPill` is also used in the copies table, the loans table and the Book details page.
- `Pagination` is generic (page, page size, total, label), so it can be reused for any paged list.
- `ProtectedRoute` also checks the role for librarian-only pages.
- `LoansTable` (built) has the card look: a bordered, rounded wrapper that scrolls sideways on a narrow screen. `CopiesTable` needs the same, so when it is built, extract a small shared wrapper. Don't build a generic `DataTable` until a third table appears. The two tables stay separate because they show different data (`Loan` rows, not `Copy` rows).
- `src/loans/dates.ts` (`formatDate`, `daysUntil`) is only used by loans today. `CopiesTable` will show due dates too: when it does, move the file to a shared place.
- The book title in `LoansTable` is plain text. Make it a link to `/books/:id` when `BookDetailsPage` exists.
- The page container (`max-width: 1280px`, padding) is repeated in `CatalogPage.module.css` and `MyLoansPage.module.css`. When the third page needs it, move it to `AppLayout` or a shared `PageContainer`.
