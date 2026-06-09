# Task breakdown by feature

This task list is derived from `docs/product/PRD.md` and `docs/product/User Stories.md`. Use it to assign developers by feature branch before merging work back into `main`.

## Assignment overview

| Epic | Stories | Folder | Branch prefix | Depends on |
| --- | --- | --- | --- | --- |
| Foundation | Shared | `src/app`, `src/shared`, `src/entities` | `chore/foundation-*` | None |
| Authentication & session | US-01, US-02 | `src/features/auth` | `feature/auth-*` | Foundation |
| Self-registration | US-03 | `src/features/registration` | `feature/registration-*` | Auth service contracts |
| Catalog & search | US-04, US-05 | `src/features/catalog` | `feature/catalog-*` | Foundation |
| Borrow flow | US-06, US-07 | `src/features/borrow-flow` | `feature/borrow-*` | Auth, Catalog |
| Librarian approval | US-08, US-09 | `src/features/librarian-approval` | `feature/librarian-*` | Auth, Borrow flow |
| Returns & fines | US-10, US-11 | `src/features/returns` | `feature/returns-*` | Auth, Borrow flow |
| Fault tolerance & QA | Error catalog, network timeout | Shared + affected features | `test/*`, `fix/*` | Feature implementations |

## Foundation tasks

### TASK-FND-01: App routing and guards contract

- Owner: Lead/frontend platform dev.
- Folder: `src/app`, `src/shared/constants`, `src/shared/types`.
- Deliverables:
  - Add real routing strategy for `/login`, `/register`, `/catalog`, `/catalog/:bookId`, `/librarian-dashboard`, `/returns`, and `/403`.
  - Define protected route metadata: public, authenticated, librarian-only.
  - Keep feature registration in `src/app/routes`.
- Acceptance:
  - Unknown/protected routes do not expose feature screens without auth.
  - `npm run lint` and `npm run build` pass.

### TASK-FND-02: Dataverse API adapter and error model

- Owner: Platform/API dev.
- Folder: `src/shared/api`, `src/shared/types`.
- Deliverables:
  - Wrap generated Dataverse services behind stable app-level helpers.
  - Normalize API errors: `AUTH_FAILED`, `BOOK_NOT_AVAILABLE`, network timeout, unknown error.
  - Add request timeout helper with 10 second default for mutation flows.
- Acceptance:
  - Feature UI code never imports directly from `src/generated`.
  - Errors can be rendered consistently by forms/toasts.

### TASK-FND-03: Shared UI primitives

- Owner: UI/shared dev.
- Folder: `src/shared/components`.
- Deliverables:
  - Button with loading/disabled state.
  - Text input with inline validation message.
  - Select/dropdown, pagination controls, modal, toast, skeleton list.
  - Empty/error state components.
- Acceptance:
  - Components are reusable by auth, catalog, borrow, approval, and returns.

## Authentication & session

### TASK-AUTH-01: Login form validation and UI

- Story: US-01.
- Branch: `feature/auth-us01-login-form`.
- Folder: `src/features/auth`.
- Deliverables:
  - Email and password form.
  - Email regex validation on blur.
  - Required password validation.
  - Submit button disables and shows loading during request.
- Acceptance:
  - Invalid email shows inline error.
  - Double submit is prevented.

### TASK-AUTH-02: Internal login service

- Story: US-01.
- Branch: `feature/auth-us01-service`.
- Folder: `src/features/auth/services`.
- Deliverables:
  - Implement `authenticateWithPassword`.
  - Query `cr_AppCredential`.
  - Validate active account.
  - Map role codes: Patron `300000001`, Librarian `300000000`.
- Acceptance:
  - Patron login routes to catalog.
  - Librarian login routes to librarian dashboard.
  - Wrong credentials show `Email hoặc mật khẩu không chính xác.`
  - Locked account is blocked.

### TASK-AUTH-03: Session restore and route guard

- Story: US-02.
- Branch: `feature/auth-us02-session-guard`.
- Folder: `src/features/auth`, `src/app/routes`.
- Deliverables:
  - Store successful session in `sessionStorage`.
  - Restore session after refresh.
  - Guard authenticated routes.
  - Guard librarian-only routes.
- Acceptance:
  - Refresh keeps user authenticated.
  - Direct URL access to protected pages redirects to `/login`.
  - Patron access to librarian pages shows `/403`.

## Self-registration

### TASK-REG-01: Registration form and validation

- Story: US-03.
- Branch: `feature/registration-us03-form`.
- Folder: `src/features/registration`.
- Deliverables:
  - Full name, email, phone, password, confirm password fields.
  - Required field validation.
  - Password complexity validation.
  - Confirm password match validation.
- Acceptance:
  - Weak password is blocked client-side.
  - No Dataverse request is sent when validation fails.

### TASK-REG-02: Registration service and duplicate email check

- Story: US-03.
- Branch: `feature/registration-us03-service`.
- Folder: `src/features/registration/services`.
- Deliverables:
  - Check duplicate email in `cr_AppCredential`.
  - Create patron account with default role `300000001`.
  - Mark new account active.
- Acceptance:
  - New valid patron is created.
  - Duplicate email shows a clear error.

### TASK-REG-03: Registration success flow

- Story: US-03.
- Branch: `feature/registration-us03-success-flow`.
- Folder: `src/features/registration`.
- Deliverables:
  - Success toast/message.
  - Redirect back to login after 3 seconds.
  - Pre-fill login email after redirect.
- Acceptance:
  - Success path matches PRD timing and messaging.

## Catalog & search

### TASK-CAT-01: Catalog search input with debounce

- Story: US-04.
- Branch: `feature/catalog-us04-debounce-search`.
- Folder: `src/features/catalog`.
- Deliverables:
  - Search input.
  - Use 300ms debounce.
  - Trigger one search after typing stops.
- Acceptance:
  - Rapid typing sends no intermediate API requests.
  - Final keyword sends exactly one request after 300ms.

### TASK-CAT-02: Catalog query service

- Stories: US-04, US-05.
- Branch: `feature/catalog-query-service`.
- Folder: `src/features/catalog/services`.
- Deliverables:
  - Implement `searchBooks`.
  - Query by title or ISBN.
  - Filter by category.
  - Support `$top` and `$skip`.
  - Return total count if available.
- Acceptance:
  - Search query matches PRD filter behavior.
  - Pagination includes current filters.

### TASK-CAT-03: Catalog list, filters, pagination, loading states

- Stories: US-04, US-05.
- Branch: `feature/catalog-us05-list-pagination`.
- Folder: `src/features/catalog/components`.
- Deliverables:
  - Book grid/list.
  - Category dropdown.
  - Server-side pagination.
  - Skeleton loading.
  - Empty result state.
- Acceptance:
  - Changing category resets/updates page correctly.
  - Page 2 sends `$skip=12` when page size is 12.

## Borrow flow

### TASK-BOR-01: Book detail page

- Story: US-06.
- Branch: `feature/borrow-us06-book-detail`.
- Folder: `src/features/borrow-flow`.
- Deliverables:
  - Book detail UI.
  - Available copy count.
  - Borrow CTA state.
- Acceptance:
  - Borrow button is available only when copies are available and user is eligible.

### TASK-BOR-02: Borrow eligibility service

- Stories: US-06, US-07.
- Branch: `feature/borrow-us07-eligibility`.
- Folder: `src/features/borrow-flow/services`.
- Deliverables:
  - Count active + pending borrow records for patron.
  - Enforce max quota of 3.
  - Check available book copy.
- Acceptance:
  - Quota exceeded blocks borrow request.
  - No available copy blocks borrow request.

### TASK-BOR-03: Create borrow request

- Story: US-06.
- Branch: `feature/borrow-us06-create-request`.
- Folder: `src/features/borrow-flow/services`.
- Deliverables:
  - Create `cr_BorrowRecord`.
  - Set status Pending `200000000`.
  - Bind current patron from session.
  - Show confirmation modal and success toast.
- Acceptance:
  - Successful request shows PRD success message.
  - New request appears with Pending status.

## Librarian approval

### TASK-LIB-01: Pending requests dashboard

- Story: US-08.
- Branch: `feature/librarian-us08-pending-list`.
- Folder: `src/features/librarian-approval`.
- Deliverables:
  - Librarian-only pending request list.
  - Patron, book, copy barcode, request date columns.
  - Loading and empty states.
- Acceptance:
  - Only status Pending `200000000` appears.
  - Patron users cannot access this screen.

### TASK-LIB-02: Approve borrow request

- Story: US-08.
- Branch: `feature/librarian-us08-approve`.
- Folder: `src/features/librarian-approval/services`.
- Deliverables:
  - Update borrow record to Active `200000001`.
  - Update book copy to Borrowed `100000001`.
  - Handle operation failure with visible error.
- Acceptance:
  - Approved request disappears from pending list.
  - Book copy is no longer available.

### TASK-LIB-03: Reject borrow request with reason

- Story: US-09.
- Branch: `feature/librarian-us09-reject`.
- Folder: `src/features/librarian-approval`.
- Deliverables:
  - Rejection modal with required reason.
  - Update borrow record to Rejected `200000003`.
  - Save reason into notes.
- Acceptance:
  - Empty reason cannot submit.
  - Rejected request disappears from pending list.

## Returns & fines

### TASK-RET-01: Return lookup by barcode

- Story: US-10.
- Branch: `feature/returns-us10-barcode-lookup`.
- Folder: `src/features/returns`.
- Deliverables:
  - Barcode search input.
  - Find active borrow record by book copy barcode.
  - Display patron, book, due date, current status.
- Acceptance:
  - Valid barcode returns active borrow record.
  - Invalid barcode shows not found/error state.

### TASK-RET-02: Fine calculation

- Story: US-11.
- Branch: `feature/returns-us11-fine-calculation`.
- Folder: `src/features/returns/services`.
- Deliverables:
  - Calculate overdue days.
  - Calculate fine at 5,000 VND per day.
  - Return zero for on-time returns.
- Acceptance:
  - 5 days overdue returns 25,000 VND.
  - On-time return has no fine confirmation requirement.

### TASK-RET-03: Complete return workflow

- Story: US-11.
- Branch: `feature/returns-us11-complete-return`.
- Folder: `src/features/returns`.
- Deliverables:
  - Confirm return action.
  - Require fine collected checkbox when fine > 0.
  - Update borrow record to Returned `200000002`.
  - Update book copy to Available `100000000`.
- Acceptance:
  - Fine returns cannot complete until collection is confirmed.
  - Successful return updates both borrow record and book copy.

## Cross-feature QA tasks

### TASK-QA-01: Acceptance test matrix

- Owner: QA/dev in test role.
- Folder: `docs/development` or future test folder.
- Deliverables:
  - Map each AC from PRD and user stories to manual or automated test cases.
  - Include happy path, validation failures, permission failures, and network failures.
- Acceptance:
  - Every user story has at least one test case.

### TASK-QA-02: Fault tolerance behavior

- Owner: Shared platform + feature owners.
- Folder: `src/shared/api`, affected feature folders.
- Deliverables:
  - Timeout handling for 10 second network failures.
  - User-facing toast messages for known API errors.
  - Button loading states reset after failure.
- Acceptance:
  - Network interruption in approval flow shows the PRD error message.
  - User can retry after failure.

## Suggested first sprint

1. TASK-FND-01, TASK-FND-02, TASK-FND-03.
2. TASK-AUTH-01, TASK-AUTH-02, TASK-AUTH-03.
3. TASK-CAT-01, TASK-CAT-02.
4. TASK-QA-01 starts in parallel after task owners confirm AC mapping.

After Sprint 1, borrow, librarian, and returns work can proceed with less cross-team blocking.
