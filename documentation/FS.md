# FS — Functional Specification

**Product:** CS Catering website and desktop administrator application  
**Version:** 1.0 · **Prepared:** 2026-12-13  
**Source of truth:** Current HTML/CSS/JavaScript and SQL in this repository.

## 1. Modules

| Module | Entry points | Main behavior |
|---|---|---|
| Public navigation | `index.html`, `about.html`, `menu.html`, `store.html` | Navigate public content, rental catalog, and cleaning store. |
| Customer account | `user-login/login.html`, `login.js` | Register/sign in, read/update own profile, sign out. |
| Event booking | `event-booking/index.html`, `booking.js` | Multi-step validation, dynamic form options/layout, rental selection, estimated rental total, authenticated submission and child rows. |
| Customer request tracking | `event-booking/pages/requests.html`, `booking-details.html` | List own event requests, inspect selected request, show statuses. |
| Store inquiry | `store.html`, `assets/js/store.js` | Browse/filter products, cart, delivery area and payment choice, WhatsApp message creation. |
| Desktop authentication | `Admin Desktop App/ui/admin-login.html`, `admin-login.js` | Sign in with Supabase Auth, verify `is_admin`, register an account for later approval, and continue to the app home page. |
| Desktop admin dashboard | `Admin Desktop App/ui/admin.html`, `admin.js` | Rental/cleaning catalogs, stock, users, delivery areas, event requests, approvals, deletion, and bill printing. |
| Desktop offline store/sync | IndexedDB helpers in `Admin Desktop App/ui/admin.js` | Cache data, persist supported outbox changes, validate cloud baselines, sync on reconnect/focus. |

## 2. Customer account flow

1. User selects Login or Register.
2. Registration collects full name, phone, and delivery address as auth metadata; Supabase creates a profile through the `handle_new_user` trigger.
3. Sign-in establishes a Supabase Auth session.
4. Signed-in account view loads `profiles` fields and permits updates to full name, phone, and delivery address.
5. Sign-out clears the auth session and returns the user to signed-out account state.

Validation: email/password controls use browser form constraints; profile fields use required/minlength/pattern constraints defined in HTML. The database policy limits profile read/update to the authenticated user ID.

## 3. Event booking flow

1. Load event option/layout records, active rental items, shop details, and the current profile when available.
2. Guide the user through sequential form steps. A user may revisit earlier steps and edit summary sections.
3. Validate required fields per step; event date is constrained to today or later; selected rental quantities are capped at currently available inventory.
4. Compute estimated rental totals from selected quantities and current rental prices. The estimate is informational and excludes catering service charges unless explicitly represented in configured form fields.
5. Require an authenticated user and confirmations before submission.
6. Insert `event_bookings`, then associated rental lines and dietary requirements. On success, cache the confirmation summary in session storage and navigate to the confirmation page with the booking ID.
7. Customer request pages query records for the current user and display request status/reference/date/guest count. Details view requires the booking identifier and authenticated access.

Database constraints validate customer fields, date/time, guest count, status, district, rental line quantity/availability, and ownership policies. A child-row insert failure is surfaced as submission failure; implementers should verify whether the parent booking is cleaned up on partial failure.

## 4. Store order inquiry flow

1. Load active cleaning-store products and active delivery areas.
2. Filter products and add/change/remove quantities in the in-memory cart.
3. Checkout computes the selected total and optionally prefills customer contact/address details from profile data.
4. COD is enabled only when the selected delivery area permits it; unavailable COD is changed to card selection.
5. Submission composes a WhatsApp URL containing items, total, name, phone, delivery/billing addresses, and payment selection.

This flow hands off to WhatsApp and does not persist an order or process payment in the current implementation.

## 5. Desktop administrator flow

### Sign-in and role verification

1. Electron opens `Admin Desktop App/ui/admin-login.html`.
2. Login uses Supabase Auth and calls `is_admin()` before allowing access.
3. Unapproved accounts receive an access message. Registration alone does not provide admin privileges.
4. Verified login continues to the home page. Electron-only navigation exposes Admin dashboard and Sign out.
5. The dashboard checks `is_admin()` again and redirects unauthenticated/unapproved accounts to the desktop login.

### Catalogs

- Toggle between rental items (`rental_items`) and cleaning products (`store_products`).
- Create/edit product fields: name, description, price, stock, active visibility, and image.
- New product photos are required; files are limited to image types and 5 MB by client-side validation, then uploaded to the matching Storage bucket.
- Delete removes the row and then attempts to remove its stored image.
- Rental stock controls update total and available values, requiring whole nonnegative integers and `available <= total`.
- Cleaning stock controls adjust in-stock quantity and allow marking availability on/off.

### Users

- `admin_list_users()` returns account/profile summaries.
- Admin may grant/revoke another account’s admin role using `admin_set_user_admin()`.
- Admin may delete an eligible non-admin account using `admin_delete_user()`.
- UI prevents self-role changes and does not offer user deletion for admin-role rows; database functions provide additional safeguards.

### Delivery areas

The interface represents one area per line as `Area name | COD` or `Area name | online`. Saving replaces the configured set. The database enforces unique area names; public store pages read active areas.

### Event review

- Admin loads event rows with linked rental and dietary details.
- Views separate pending-like statuses (`pending`, `under_review`, `quoted`) from approved/in-progress/completed statuses.
- Pending requests can be confirmed; any status outside the supported pending set cannot be approved through that action.
- Admin can delete a booking, which cascades to dependent records under the database schema.
- Bill view displays booking/customer/event/rental summary and uses shop owner profile data when available.

## 6. Offline cache and synchronization

### Cache contents

IndexedDB database `cs-catering-admin-local`, schema version 2, contains stores for rental items, cleaning products, event bookings, delivery areas, verified-admin metadata, and an outbox.

### Offline access

- A local verified-admin marker is written after successful online role verification.
- At offline startup, cached Supabase session identity must match that verified user marker.
- Cached snapshots are used for products, bookings, and delivery areas. Data must have been downloaded while online to appear offline.

### Supported queued changes

| Change | Local effect | Sync check |
|---|---|---|
| Rental/cleaning stock | Updates cached row and appends outbox item. | Current cloud total/available must match captured base values. |
| Event approval | Changes cached status to confirmed and queues status change. | Cloud status and `updated_at` must match captured baseline. |
| Event deletion | Removes booking from cache and queues delete. | Cloud status and `updated_at` must match captured baseline. |
| Delivery-area replacement | Replaces local area list and queues the set. | Cloud area names/COD flags must match captured list. |

Queue processing occurs when the app detects reconnection or regains focus. Successfully applied changes are removed. Conflicts are retained with a `conflict` state and surfaced in sync status; current UI has no full conflict-resolution workflow. Cloud/network failures leave queued work for retry.

### Online-only behavior

Catalog create/edit/delete including image uploads, user role/deletion changes, first-time sign-in, and operations not listed above require connectivity. Printing may require online profile/shop details.

## 7. Error handling and validation

- Supabase errors are displayed in module-specific live status text or alerts.
- Booking form reports field errors and server-side rejection; it must not imply a booking was accepted if database insertion failed.
- Product stock changes reject negative/fractional values and invalid available-to-total combinations.
- Offline status displays pending and held-conflict counts.
- RLS/RPC is authoritative; client-side checks are usability controls and not security boundaries.

## 8. Functional acceptance checks

Detailed requirement-to-check mappings are in [Traceability Matrix](Traceability-Matrix.md). This functional description does not claim that these checks have been executed.
