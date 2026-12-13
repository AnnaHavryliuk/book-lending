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
2. **Catalog (member)**: title, search input, genre select, "Available only" checkbox, responsive grid of book cards (coloured cover with initial, title, author and genre, availability pill such as "2 of 3 copies available"), and pagination below the grid. Each card has a full-width action button at the bottom: **Borrow** (green fill) when at least one copy is available, or a disabled grey **Unavailable** button when none is. The cover and title area links to the matching book details screen. The ISBN is not shown on cards.
   - **Pagination:** "Showing 1-8 of 48 books" and a row with Previous (disabled on the first page), page numbers with the current page highlighted, an ellipsis, the last page, and Next. The mockup shows 8 books per page (2 rows of 4); the page size is a constant and can be changed.
   - **No results** (separate artboard): when the search or filters match nothing, a message "No books match ..." with a "Clear search and filters" button, and no pagination.
3. **Book details (member), two states.** Both show the cover, title, author and genre, and a small muted ISBN line (shown only when the book has an ISBN):
   - **No copy available** (example: Dune, 0 of 2): amber availability pill, disabled **Currently unavailable** button with a hint to check back after a copy is returned, copies table with all copies borrowed and their due dates.
   - **Copy available** (example: The Hobbit, 1 of 2): green availability pill, **Borrow this book** button, copies table showing one Available copy (no due date) and one Borrowed copy.
4. **My loans**: table of current loans (book, borrowed, due back, status pill including overdue).

### Librarian
The librarian uses the same Catalog and Book details screens with extra controls shown only for the librarian role (no separate "manage books" screen).
5. **Catalog (librarian)**: same as the member catalog (including pagination), but the cards have Edit and Delete buttons instead of Borrow, and there is an "Add a book" button next to the title. The cover and title area links to the librarian book details.
6. **Book details (librarian)**: same layout as the member version (including the ISBN line), but with Edit book and Delete book buttons instead of Borrow, and extra "Borrowed by" and "Action" columns in the copies table. Each borrowed copy has a **Mark returned** button: the librarian records the return when the physical book is handed back. Shows a note that a book with copies on loan can't be deleted. (Only the no-copy-available example is drawn.)
7. **Add a book** (separate page): empty form: title, author, genre, number of copies, ISBN (optional), description, Save book and Cancel. Back link to the catalog.
8. **Edit book** (separate page): same form prefilled, with an inline validation error on ISBN ("ISBN must have 13 digits."), Save changes, Cancel, and a Delete book button.
9. **Delete confirmation** (modal dialog): "Delete this book?", states that the book and its copies are removed and it cannot be undone, and that a book with copies on loan can't be deleted. Cancel and red Delete book buttons.

Why separate pages for add/edit: forms are large, each gets its own URL (`/books/new`, `/books/:id/edit`), validation and back-button behaviour are simple with React Router, and there is no focus-trap work. Delete stays a small modal confirmation.

## Behavior notes
- **Clickable book card:** the whole card opens the book details. The title is the real link, and the action buttons (Borrow, Edit, Delete) still work on their own. Hover and focus styling is on the card, so it is obvious it is clickable. In the canvas mockup the cover and title area is one link as an approximation.
- **Catalog pagination:**
  - Server-side: the API returns one page of books plus the total count. The frontend never loads the full list.
  - The page, search text and filters live in the URL, so Back, refresh and shared links work.
  - Reset to page 1 whenever the search or a filter changes.
  - A page number beyond the last page redirects to the last page. An empty result shows the no-results view.
  - Accessibility: the pagination is a labelled navigation ("Pagination"), the current page is marked as current, and page buttons have labels such as "Page 2". Previous and Next are disabled at the ends.

## Routes
- `/login`
- `/` catalog (members see Borrow, librarians see Edit/Delete and Add); query string `?page=&search=&genre=&availableOnly=`
- `/books/:id` book details (member: Borrow; librarian: Edit / Delete)
- `/loans` my loans (member)
- `/books/new` add book (librarian only)
- `/books/:id/edit` edit book (librarian only)

## Flow
Member: Login -> Catalog -> Borrow (from the card, or from Book details) -> My loans.
Librarian: Login -> Catalog -> Add a book -> Save returns to Catalog; Catalog or Book details -> Edit -> Save changes or Delete -> confirm -> back to Catalog.
Return: Librarian -> Book details -> Mark returned on a borrowed copy -> the copy becomes available.

## Business rules
- Domain model: Book (title) vs Copy (physical item). Copy status is `available` or `borrowed` only.
  - "Returned" is not a status: when the librarian marks a copy returned, `returnedAt` is set on its Loan and the copy becomes `available`.
  - "Overdue" is derived, not stored: a copy or loan is overdue when it is borrowed and its due date is in the past. It maps to the red pill.
- ISBN is optional: validate its format (13 digits) only when it is filled in, so older or local books can be added without one. It is shown on the Book details screens only, and the line is hidden when empty.
- Borrowing: the server creates the Loan, picks an `available` copy and sets `dueAt = borrowedAt + loan period`. The client never sends dates. The mockup shows dates only as examples.
- Hiding librarian controls in the UI is not security: the backend must reject add, edit, delete and mark-returned from non-librarians (for example `POST /loans/:id/return`).

### Open questions (not decided yet)
- Loan rules. Suggested defaults: a fixed 14-day loan period, no renewals, at most 5 active loans per member, no second copy of the same book for the same member.
- A book with copies on loan can't be deleted (rule shown in the design). Confirm or change this when designing the backend.

## Future improvements
- **Reservations (out of scope for now):** members could join a queue for a book with no available copy. The queue belongs to a Book. When a copy is returned it becomes `held` for the first person in the queue for a limited time, and that member's Reserve button turns into Borrow. This needs a Reserve button on the catalog and details screens, a Reservations list on My loans, a `held` copy state and a "ready to collect" reservation state.
