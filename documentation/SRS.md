# SRS — Software Requirements Specification

**Product:** CS Catering website and Admin Desktop App  
**Version:** 1.0  
**Prepared:** 2026-12-13  
**Status:** Baseline derived from the current repository; stakeholder approval and execution testing are pending.

## 1. Purpose

This specification records the observable requirements for the customer website and the separate Electron administrator application. It is intended for implementation, review, and acceptance planning. It describes current behavior and explicitly marks proposed quality targets as requiring confirmation.

## 2. Scope

The customer website presents CS Catering, rental inventory, cleaning-store products, customer accounts, and event booking. Customers can submit an event request and view their own requests. The cleaning-store cart prepares an order message for WhatsApp; this repository does not implement a payment gateway or server-side store order record.

The Admin Desktop App has its own sign-in and dashboard UI under `Admin Desktop App/ui/`. It uses Electron and the project’s Supabase configuration. Admin UI pages are removed from the public website. Supabase retains the administrator authorization functions and policies needed by the desktop app.

Desktop offline support uses IndexedDB (`cs-catering-admin-local`) for cached catalogs, event requests, delivery areas, and queued supported changes. Offline changes supported by the current implementation are rental/cleaning stock quantities, event approval/deletion, and delivery-area replacement. Product create/edit/delete with image storage, user administration, and first sign-in require a connection.

## 3. Users and stakeholders

- **Visitor:** browses the public pages and catalogs.
- **Registered customer:** maintains profile details, submits event requests, and checks request status.
- **Administrator:** signs in through the desktop application and manages catalogs, stock, delivery areas, users, and event requests.
- **Business owner/operator:** defines inventory, delivery rules, event response process, and administrator access.
- **Maintainer:** updates the front end, Electron shell, and Supabase SQL/configuration.

## 4. Operating environment and dependencies

- Current desktop target: Electron on Windows; desktop shell source is `Admin Desktop App/main.js`.
- Web UI: HTML, CSS, and JavaScript, with Supabase JavaScript client loaded by CDN.
- Persistent backend: Supabase Auth, PostgreSQL, Row Level Security, and Storage.
- Local offline cache: Chromium IndexedDB in the Electron profile; it is not encrypted by the application.
- External services: Supabase and WhatsApp deep-link ordering. Availability of remote fonts/icons is not guaranteed offline.

## 5. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The website shall provide Home, About, Rentals, Store, My Requests, and customer Account navigation. |
| FR-02 | Visitors shall be able to browse active rental and cleaning-store products and see their descriptions, prices, and availability. |
| FR-03 | Customers shall be able to register, sign in, view/update their profile, and sign out through Supabase Auth. |
| FR-04 | A signed-in customer shall be able to submit an event request with customer/event details, chosen available rentals, and dietary requirements. The system shall show a confirmation/reference after successful submission. |
| FR-05 | A customer shall be able to view only their own event requests and booking details. |
| FR-06 | The cleaning-store cart shall calculate the selected item total, collect delivery/payment preferences, and prepare an order message for WhatsApp. COD availability shall follow configured delivery areas. |
| FR-07 | The desktop application shall provide a separate administrator sign-in/register interface. Access to management functions shall be verified against the server-side administrator role. |
| FR-08 | An administrator shall be able to create, edit, and delete rental and cleaning catalog items, including image uploads, while online. |
| FR-09 | An administrator shall be able to update rental total/available stock and cleaning stock quantities. Available rental stock shall not exceed total stock. |
| FR-10 | An administrator shall be able to view registered users, change administrator access, and delete eligible non-administrator accounts while online. |
| FR-11 | An administrator shall be able to view and replace delivery-area names and COD settings. |
| FR-12 | An administrator shall be able to review pending/approved event requests, print a bill view, approve a request, and delete a request. |
| FR-13 | After a verified admin has used the desktop dashboard online, the desktop app shall open cached admin data offline when its saved local admin session matches the previously verified account. |
| FR-14 | The desktop app shall persist supported offline edits locally and attempt to synchronize them with Supabase when connectivity returns or the dashboard regains focus. |
| FR-15 | Before applying queued inventory or booking changes, synchronization shall check the relevant cloud baseline. A conflicting cloud change shall be retained for review rather than silently overwritten. |
| FR-16 | The public website shall not expose the administrator login/dashboard navigation or the former website admin pages. |

## 6. Data requirements

Primary entities are `profiles`, `admin_users`, `rental_items`, `store_products`, `delivery_areas`, `event_bookings`, `booking_rental_items`, `booking_dietary_requirements`, quotations, and booking notes. Supabase Auth owns credentials; `profiles` holds customer contact fields. Catalog product photos are stored in Supabase Storage buckets.

The desktop IndexedDB stores cached rows and an outbox. Its contents are device/profile-local and may be lost if the Electron profile is cleared. Offline changes are not a substitute for the Supabase source of truth.

## 7. External interface requirements

- Supabase Auth handles account registration, sign-in, session persistence, and sign-out.
- Supabase PostgREST/RPC applies role checks and RLS to database operations.
- Supabase Storage serves catalog photos and accepts admin uploads.
- WhatsApp receives a URL-encoded store order message; no in-app transaction status is created for that path.
- Electron opens local app pages and is expected to open approved external HTTPS links in the system browser.

## 8. Non-functional requirements

- **NFR-01 Security:** database authorization must be enforced by Supabase RLS/RPC, not only by hiding UI controls.
- **NFR-02 Privacy:** customers may read/update only their own profile and booking records, subject to the configured SQL policies.
- **NFR-03 Integrity:** inventory checks and server constraints must prevent negative stock and available stock above total stock.
- **NFR-04 Offline:** cached dashboard data and supported queued edits must remain available after closing/reopening the Electron app, provided its local profile remains intact.
- **NFR-05 Conflict safety:** an offline change must not silently replace changed cloud data.
- **NFR-06 Compatibility:** public pages must remain usable in supported modern browsers; Electron must retain its current secure renderer settings (`contextIsolation`, `nodeIntegration: false`, `sandbox`).
- **NFR-07 Usability:** major page navigation and core forms must remain usable at desktop and narrow window widths; navigation bar sizing is centralized in `assets/css/header-standard.css`.
- **NFR-08 Availability:** online data operations require Supabase connectivity; user administration and catalog photo operations are online-only.

Numerical performance, accessibility conformance, supported browser versions, retention, backup, and recovery targets have not been supplied and require stakeholder decisions.

## 9. Constraints and assumptions

- The desktop app runs from the project checkout because `main.js` references sibling public assets/configuration.
- First-time administrator approval is performed by an existing administrator/project owner through the secured database workflow.
- A successful online administrator verification and dashboard visit are required to establish the local cache/verified identity.
- Website and desktop share Supabase data and public assets, but the admin HTML/CSS/JS are maintained in `Admin Desktop App/ui/`.
- Offline cache data is not encrypted; device access must be controlled externally.

## 10. Acceptance overview

Acceptance should cover each FR/NFR through the matrix in [Traceability Matrix](Traceability-Matrix.md). This baseline was prepared from source inspection; no execution test results are asserted here.
