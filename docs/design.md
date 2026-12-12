# Book Lending App: UI design

Design canvas (private artifact, 8 screens, clickable in Play mode):
https://claude.ai/artifact/RqVQFb4fc77vVRVhQ8Kzb9

Plain HTML/CSS mockup of the capstone frontend (React + TypeScript). Sample data only; titles, names and dates are placeholders.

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
Fluid pages (design width 1280px). Header on every screen: brand "Book Lending", nav links, user name and role, Log out button. Member nav: Catalog, My loans. Librarian nav: Catalog only (management controls live on the catalog itself).

## Screens
### Member
1. **Login**: centered card, email and password fields, Sign in button, note that the demo uses two hard-coded accounts (member, librarian).
2. **Catalog (member)**: title, search input, genre select, "Available only" checkbox, responsive grid of book cards (coloured cover with initial, title, author and genre, availability pill such as "2 of 3 copies available"). Each card links to the book details.
3. **Book details**: back link, cover, title, author and genre, description, Reserve button, availability pill, table of copies (copy, status, due date), number of reservations in the queue.
4. **My loans**: table of current loans (book, borrowed, due back, status pill including overdue), and a Reservations list with queue position and Cancel reservation button.

### Librarian
The librarian uses the same Catalog screen with extra controls shown only for the librarian role (no separate "manage books" screen).
5. **Catalog (librarian)**: same as the member catalog, plus an "Add a book" button next to the title, and Edit and Delete buttons at the bottom of every book card. The cover and title area still links to the book details.
6. **Add a book** (separate page): empty form: title, author, genre, number of copies, ISBN, description, Save book and Cancel. Back link to the catalog.
7. **Edit book** (separate page): same form prefilled, with an inline validation error on ISBN ("ISBN must have 13 digits."), Save changes, Cancel, and a Delete book button.
8. **Delete confirmation** (modal dialog): "Delete this book?", states that the book and its copies are removed and it cannot be undone, and that a book with active loans or reservations can't be deleted. Cancel and red Delete book buttons.

Why separate pages for add/edit: forms are large, each gets its own URL (`/books/new`, `/books/:id/edit`), validation and back-button behaviour are simple with React Router, and there is no focus-trap work. Delete stays a small modal confirmation.

## Suggested React components
- `Header` (nav and user info; links differ by role)
- `ProtectedRoute` (redirect to login; role check for librarian pages)
- `BookCard` (renders `BookAdminActions` only for librarians), `BookAdminActions` (Edit / Delete), `StatusPill`
- `SearchBar` / filters, `AddBookButton` (librarian only)
- `CopiesTable`, `LoansTable`
- `FormField` (label, input, error message), `BookForm` (shared by add and edit)
- `ConfirmDialog` (delete confirmation)
- Pages: `LoginPage`, `CatalogPage`, `BookDetailsPage`, `MyLoansPage`, `AddBookPage`, `EditBookPage`

## Routes
- `/login`
- `/` catalog (librarian sees extra controls)
- `/books/:id` book details
- `/loans` my loans (member)
- `/books/new` add book (librarian only)
- `/books/:id/edit` edit book (librarian only)

## Flow
Member: Login -> Catalog -> Book details -> Reserve -> My loans.
Librarian: Login -> Catalog -> Add a book -> Save returns to Catalog; Catalog -> Edit -> Save changes or Delete -> confirm -> back to Catalog.

## Notes and assumptions
- Domain model: Book (title) vs Copy (physical item); copy status: available, reserved, borrowed, overdue, returned.
- Loan period and reservation rules are not decided yet; the mockup shows dates only as examples.
- Rule shown in the design: a book with active loans or reservations can't be deleted. Confirm or change this when designing the backend.
- Hiding librarian controls in the UI is not security: the backend must reject add, edit and delete from non-librarians.
- Catalog, loans and form screens are static mockups; only links between screens work.
