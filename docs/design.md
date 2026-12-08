# Book Lending App: UI design

Design canvas (private artifact, 5 screens, clickable in Play mode):
https://claude.ai/artifact/RqVQFb4fc77vVRVhQ8Kzb9

Plain HTML/CSS mockup of the capstone frontend (React + TypeScript). Sample data only; titles, names and dates are placeholders.

## Look
- Background: warm paper `#FAF7F2`; cards/surfaces `#FFFFFF`; borders `#E7E1D6`
- Text: ink `#1F2937`; muted `#5B6470`
- Accent / primary button: deep green `#2F5D50` (white text)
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
Fluid pages (design width 1280px). Header on every screen: brand "Book Lending", nav links, user name and role, Log out button. Member nav: Catalog, My loans. Librarian nav: Catalog, Manage books.

## Screens
1. **Login**: centered card, email and password fields, Sign in button, note that the demo uses two hard-coded accounts (member, librarian).
2. **Catalog**: title, search input, genre select, "Available only" checkbox, responsive grid of book cards (coloured cover with initial, title, author and genre, availability pill such as "2 of 3 copies available"). Each card links to the book details.
3. **Book details**: back link, cover, title, author and genre, description, Reserve button, availability pill, table of copies (copy, status, due date), number of reservations in the queue.
4. **My loans**: table of current loans (book, borrowed, due back, status pill including overdue), and a Reservations list with queue position and Cancel reservation button.
5. **Librarian: add book form**: title, author, genre, number of copies, ISBN (shown with an inline validation error "ISBN must have 13 digits."), description, Save book and Cancel buttons.

## Suggested React components
- `Header` (nav and user info; links differ by role)
- `ProtectedRoute` (redirect to login; role check for librarian pages)
- `BookCard`, `StatusPill`
- `SearchBar` / filters
- `CopiesTable`, `LoansTable`
- `FormField` (label, input, error message), `BookForm`
- Pages: `LoginPage`, `CatalogPage`, `BookDetailsPage`, `MyLoansPage`, `AddBookPage`

## Flow
Login -> Catalog -> Book details -> Reserve -> My loans. Librarian: Catalog / Manage books -> Add book -> Save returns to Catalog.

## Notes and assumptions
- Domain model: Book (title) vs Copy (physical item); copy status: available, reserved, borrowed, overdue, returned.
- Loan period and reservation rules are not decided yet; the mockup shows dates only as examples.
- Catalog, loans and form screens are static mockups; only links between screens work.
