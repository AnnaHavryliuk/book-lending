# Book Lending App: UI design

Mockup of the capstone frontend: https://claude.ai/artifact/RqVQFb4fc77vVRVhQ8Kzb9
Sample data only; titles, names and dates are placeholders.

## Look
- Background: warm paper `#FAF7F2`; cards/surfaces `#FFFFFF`; borders `#E7E1D6`
- Text: ink `#1F2937`; muted `#5B6470`
- Accent / primary button: deep green `#2F5D50` (white text)
- Destructive: `#B42318` (outline for Delete buttons, fill for the confirm button)
- Inputs: 1px `#C9C2B4`, radius 8px, min height 44px
- Cards: radius 12px, 1px border
- Headings: Georgia (serif); body: system sans-serif
- Buttons: primary = green fill; secondary = green outline; min height 44-48px
- Error text / border: `#B42318`

### Status pills
| Meaning | Background | Text |
|---|---|---|
| Available / due in many days | `#DDEFE6` | `#1E4D3B` |
| Borrowed / due soon | `#FBE9C8` | `#7A4B00` |
| Overdue | `#FBE0DC` | `#8F1D12` |

## Layout
Fluid pages (design width 1280px). Top bar on every screen: brand "Book Lending", nav links, user name and role, Log out button. Member nav: Catalog, My loans. Librarian nav: Catalog only (management controls live on the catalog and book details screens).

## Screens
### Member
1. **Login**: centered card, email and password fields, Sign in button, note that the demo uses two hard-coded accounts (member, librarian).
2. **Catalog (member)**: title, search input, genre select, "Available only" checkbox, responsive grid of book cards (coloured cover with initial, title, author and genre, availability pill such as "2 of 3 copies available"), and pagination below the grid. Each card has a full-width action button at the bottom: **Borrow** (green fill) when at least one copy is available, **Reserve** (green outline) when none is. The cover and title area links to the matching book details screen. The ISBN is not shown on cards.
   - **Pagination:** "Showing 1-8 of 48 books" and a row with Previous (disabled on the first page), page numbers with the current page highlighted, an ellipsis, the last page, and Next. The mockup shows 8 books per page (2 rows of 4); the page size is a constant and can be changed.
   - **No results** (separate artboard): when the search or filters match nothing, a message "No books match ..." with a "Clear search and filters" button, and no pagination.
3. **Book details (member), two states.** Both show the cover, title, author and genre, and a small muted ISBN line (shown only when the book has an ISBN):
   - **No copy available** (example: Dune, 0 of 2): amber availability pill, **Reserve this book** button, copies table with all copies borrowed and their due dates, reservations in the queue.
   - **Copy available** (example: The Hobbit, 1 of 2): green availability pill, **Borrow this book** button, copies table showing one Available copy (no due date) and one Borrowed copy, no reservations in the queue.
4. **My loans**: table of current loans (book, borrowed, due back, status pill including overdue), and a Reservations list with queue position and Cancel reservation button.

### Librarian
The librarian uses the same Catalog and Book details screens with extra controls shown only for the librarian role (no separate "manage books" screen).
5. **Catalog (librarian)**: same as the member catalog (including pagination), but the cards have Edit and Delete buttons instead of Borrow/Reserve, and there is an "Add a book" button next to the title. The cover and title area links to the librarian book details.
6. **Book details (librarian)**: same layout as the member version (including the ISBN line), but with Edit book and Delete book buttons instead of Reserve or Borrow, and an extra "Borrowed by" column in the copies table. Shows a note that a book with copies on loan can't be deleted. (Only the no-copy-available example is drawn.)
7. **Add a book** (separate page): empty form: title, author, genre, number of copies, ISBN (optional), description, Save book and Cancel. Back link to the catalog.
8. **Edit book** (separate page): same form prefilled, with an inline validation error on ISBN ("ISBN must have 13 digits."), Save changes, Cancel, and a Delete book button.
9. **Delete confirmation** (modal dialog): "Delete this book?", states that the book and its copies are removed and it cannot be undone, and that a book with active loans or reservations can't be deleted. Cancel and red Delete book buttons.

Why separate pages for add/edit: forms are large, each gets its own URL (`/books/new`, `/books/:id/edit`), validation and back-button behaviour are simple with React Router, and there is no focus-trap work. Delete stays a small modal confirmation.

## Suggested React components
Keep the component count small; extract a component when the same markup or logic is needed a second time.
- `TopBar` (the app-wide bar: brand, nav links that differ by role, user name and role, Log out)
- `PageHeader`: the title, subtitle and an optional actions slot at the top of a page (for example "Add a book" on the catalog).
- `BookCover`: the coloured block with the book's initial; the colour is derived from the book id. Used on book cards and the Book details page.
- `ProtectedRoute` (redirect to login; role check for librarian pages)
- `BookCard`: cover, title link, author and genre, availability pill (`StatusPill`), and the action buttons (`BookActions`).
- `StatusPill`: the coloured pill and its colour mapping (available, borrowed or due soon, overdue). Reused on book cards, copies tables, loans and the book details page.
- `BookActions`: takes `hasAvailableCopies` (the card and the details page both know it) and reads the current user's role from the auth context. Members see Borrow when a copy is available, or Reserve when none is; librarians see Edit and Delete. Used on the catalog cards and on the Book details page; a `layout`/size prop (or the parent's CSS) handles full-width buttons on a card versus inline buttons on the details page.
- `SearchBar` / filters, `AddBookButton` (librarian only)
- `Pagination`: Previous, page numbers, Next and the "Showing X-Y of N" line. It gets the current page, the total number of pages (or items and page size) and a way to change the page, so it can be reused for any paged list.
- `CopiesTable`: the copies of one book on the Book details screen (copy, status, due back). It takes a `showBorrower` prop that the page sets for librarians, which adds the "Borrowed by" column. It stays a plain display component with no role check inside.
- `LoansTable`: a member's loans on My loans (book, borrowed, due back, status). Kept separate from `CopiesTable` because it shows different data (`Loan` rows, not `Copy` rows). If the table markup starts to repeat, extract a small shared wrapper; don't build a generic `DataTable` until a third table appears.
- `FormField` (label, input, error message), `BookForm` (shared by add and edit)
- `ConfirmDialog` (delete confirmation)
- Pages: `LoginPage`, `CatalogPage`, `BookDetailsPage` (role-aware and availability-aware), `MyLoansPage`, `AddBookPage`, `EditBookPage`

## Implementation notes
- **Clickable book card (stretched link pattern):** in `BookCard`, the book title is the real link (React Router `<Link to={`/books/${id}`}>`), so the link's accessible name is just the title. Stretch it over the whole card: the card has `position: relative`, and the link has a `::after` pseudo-element with `position: absolute; inset: 0`. The action buttons (Borrow, Reserve, Edit, Delete) get `position: relative; z-index: 1` so they sit above the overlay and receive their own clicks. Do not wrap the whole card in one `<a>`: buttons inside a link are invalid HTML and the screen reader would read the entire card as the link name. Put hover and focus styling on the card (for example `:focus-within`) so it is obvious the card is clickable. In the canvas mockup the cover and title area is one link as an approximation.
- **Catalog pagination:**
  - Server-side: the API takes a page and a limit (items per page) and returns that slice plus the total count, for example `GET /books?page=2&limit=8&search=...&genre=...&available=true`. The frontend never loads the full list.
  - Keep the page, search text and filters in the URL query string (React Router `useSearchParams`) so Back, refresh and shared links work.
  - Reset to page 1 whenever the search or a filter changes.
  - Handle a page number beyond the last page (redirect to the last page or show the empty state) and an empty result.
  - Markup: `<nav aria-label="Pagination">`, the current page with `aria-current="page"`, and page links with labels such as "Page 2". Previous/Next are disabled (not links) at the ends.

## Routes
- `/login`
- `/` catalog (members see Borrow/Reserve, librarians see Edit/Delete and Add); query string `?page=&search=&genre=&available=`
- `/books/:id` book details (member: Borrow or Reserve; librarian: Edit / Delete)
- `/loans` my loans (member)
- `/books/new` add book (librarian only)
- `/books/:id/edit` edit book (librarian only)

## Flow
Member: Login -> Catalog -> Borrow or Reserve (from the card, or from Book details) -> My loans.
Librarian: Login -> Catalog -> Add a book -> Save returns to Catalog; Catalog or Book details -> Edit -> Save changes or Delete -> confirm -> back to Catalog.

## Notes and assumptions
- Domain model: Book (title) vs Copy (physical item). Copy status is `available` or `borrowed` only.
  - "Returned" is not a status: returning a copy sets `returnedAt` on its Loan and the copy becomes `available`.
  - "Overdue" is derived, not stored: a copy or loan is overdue when it is borrowed and its due date is in the past. It maps to the red pill.
  - A reservation belongs to a Book (a queue of users), not to a Copy. A "held" copy state may be added later if the reservation rules need it.
- ISBN is optional: validate its format (13 digits) only when it is filled in, so older or local books can be added without one. It is shown on the Book details screens only, and the line is hidden when empty.
- Loan period and reservation rules are not decided yet; the mockup shows dates only as examples.
- Rule shown in the design: a book with active loans or reservations can't be deleted. Confirm or change this when designing the backend.
- Hiding librarian controls in the UI is not security: the backend must reject add, edit and delete from non-librarians.
