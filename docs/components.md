# Components

Guidance for building React components. The screens and behavior are in `docs/design.md`; the code is the source of truth for anything already built, so this file only lists what is still to do and decisions that are not obvious from the code.

Keep the component count small; extract a component when the same markup or logic is needed a second time.

## Not built yet
- `CatalogFilters`: search input, genre select and "Available only" checkbox on the catalog. Controlled by the URL query string; `CatalogPage` owns the state and passes values and a change callback.
- `CopiesTable`: the copies of one book on the Book details screen (copy, status, due back). It takes a `showBorrower` prop that the page sets for librarians, which adds the "Borrowed by" column, and an optional `onReturn` callback that adds the "Mark returned" button per borrowed copy. It stays a plain display component with no role check inside.
- `LoansTable`: a member's loans on My loans (book, borrowed, due back, status). Kept separate from `CopiesTable` because it shows different data (`Loan` rows, not `Copy` rows). If the table markup starts to repeat, extract a small shared wrapper; don't build a generic `DataTable` until a third table appears.
- `BookForm`: shared by the Add and Edit pages. Uses `FormField`.
- `ConfirmDialog`: the delete confirmation.
- Pages: `BookDetailsPage` (role-aware and availability-aware), `MyLoansPage`, `AddBookPage`, `EditBookPage`.

## Reuse planned for built components
- `BookActions` is also used on the Book details page. A `layout`/size prop (or the parent's CSS) handles full-width buttons on a card versus inline buttons on the details page.
- `BookCover` is also used on the Book details page, at a larger size.
- `StatusPill` is also used in the copies table, the loans table and the Book details page.
- `Pagination` is generic (page, page size, total, label), so it can be reused for any paged list.
- `ProtectedRoute` also checks the role for librarian-only pages.
