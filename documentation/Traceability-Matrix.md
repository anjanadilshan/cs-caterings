# Requirements Traceability Matrix

**Version:** 1.0 · **Prepared:** 2026-12-13  
Requirement IDs refer to [SRS](SRS.md); functional behavior is detailed in [FS](FS.md), and presentation criteria are in [UI Specification](UI-Specification.md).

## 1. Matrix

| SRS ID | Requirement summary | Implementation evidence | UI evidence | Acceptance check | Current verification |
|---|---|---|---|---|---|
| FR-01 | Public site navigation | `index.html`, `about.html`, `menu.html`, `store.html`, `assets/css/header-standard.css` | UI §3–4 | Open every public route from each shared header; verify target page loads. | Not executed |
| FR-02 | Browse active catalogs | `assets/js/script.js`, `assets/js/store.js`, Supabase catalog RLS in `user-login/database.sql` | UI §4 Rentals/Store | Active products render with correct price and availability; inactive products are omitted. | Not executed |
| FR-03 | Customer auth/profile | `user-login/login.html`, `user-login/login.js`, `user-login/database.sql` | UI §4 Account | Register/sign in; load and update own profile; sign out; verify another user cannot update it. | Not executed |
| FR-04 | Submit event request | `event-booking/booking.js`, `event-booking/event-booking.sql` | UI §4 Event booking | Submit valid request and confirm parent/child rows/reference; reject missing/invalid values. | Not executed |
| FR-05 | Customer request ownership | `event-booking/pages/requests.js`, `booking-details.js`, event-booking RLS | UI §4 Request pages | Customer sees own rows; direct access to another user’s booking is denied. | Not executed |
| FR-06 | Store WhatsApp handoff | `assets/js/store.js`, `store.html` | UI §4 Store | Cart total/message are accurate; COD disabled where area disallows it; no server order is claimed. | Not executed |
| FR-07 | Separate desktop admin access | `Admin Desktop App/main.js`, `Admin Desktop App/ui/admin-login.*`, `admin.js`, `user-login/database.sql` | UI §4 Desktop login | Approved admin enters dashboard; unapproved account remains denied; website has no admin page/link. | Not executed |
| FR-08 | Online catalog CRUD and image upload | `Admin Desktop App/ui/admin.js`, Supabase Storage/RLS | UI §4 Desktop dashboard | Create/edit/delete products; verify correct bucket/image path and public display. | Not executed |
| FR-09 | Stock updates | `Admin Desktop App/ui/admin.js` | UI §4 Desktop dashboard | Accept whole nonnegative values; reject available > total; confirm public availability refreshes. | Not executed |
| FR-10 | User/role management | `Admin Desktop App/ui/admin.js`, RPCs in `user-login/database.sql` | UI §4 Desktop dashboard | List users; grant/revoke another admin; reject self-removal/last-admin removal; delete eligible user. | Not executed |
| FR-11 | Delivery-area settings | `Admin Desktop App/ui/admin.js`, `delivery_areas` policies | UI §4 Desktop dashboard | Save a unique area set and confirm public store COD behavior follows the saved flags. | Not executed |
| FR-12 | Event review and actions | `Admin Desktop App/ui/admin.js`, event-booking schema/RLS | UI §4 Desktop dashboard | Load pending/approved views; approve pending request; delete a booking and verify cascade; print bill. | Not executed |
| FR-13 | Offline cached dashboard access | `Admin Desktop App/ui/admin-login.js`, `admin.js`, `desktop-account-nav.js` | UI §4 desktop offline | After online verification/cache, restart without internet; matching saved admin reaches cached app data. | Not executed |
| FR-14 | Queue and auto-sync supported changes | `Admin Desktop App/ui/admin.js` IndexedDB outbox | UI §4 desktop offline | Change stock/event/delivery offline; reconnect/focus; confirm each successful change reaches Supabase once and leaves outbox. | Not executed |
| FR-15 | Conflict-safe sync | `Admin Desktop App/ui/admin.js` baseline comparisons | UI §5 offline states | Modify same cloud row from another session before sync; queued change is retained and conflict count increases without overwriting cloud. | Not executed |
| FR-16 | Remove admin UI from public site | Website pages, `assets/js/account-nav.js`; old `user-login/admin/` pages removed | UI §3 | Serve website over HTTP; confirm no admin login/dashboard controls or admin-only preview route appear. | Not executed |
| NFR-01 | Server-side authorization | `user-login/database.sql`, `event-booking/event-booking.sql` | UI §4 auth | Attempt protected RPC/table/storage operations as anon/non-admin; verify denial. | Not executed |
| NFR-02 | Customer data isolation | Profile and event booking RLS policies | FS §2–3 | Attempt cross-account reads/updates; verify denial. | Not executed |
| NFR-03 | Inventory integrity | SQL checks/triggers and admin validation | FS §5 | Attempt negative stock and available above total through UI/API; verify rejection. | Not executed |
| NFR-04 | Offline persistence | IndexedDB in desktop renderer | UI §5 offline | Restart app offline and confirm cache/outbox persists in the same Electron profile. | Not executed |
| NFR-05 | Conflict safety | Outbox baseline checks | UI §5 | Verify cloud values are preserved when a baseline no longer matches. | Not executed |
| NFR-06 | Browser/Electron compatibility | Electron `main.js`, static site structure | UI §6 | Run on agreed browser/Electron matrix and verify navigation/forms. | Not executed; matrix TBD |
| NFR-07 | Navigation/responsive use | `assets/css/header-standard.css`, page styles | UI §3, §6 | Compare header dimensions at same viewport across all pages; check narrow widths and keyboard use. | Not executed |
| NFR-08 | Online dependency clarity | Admin module status/error handling | FS §6–7 | Disconnect network and confirm online-only operations explain their limitation. | Not executed |

## 2. Coverage notes

- Every current SRS functional requirement has at least one code location and an acceptance check.
- The matrix lists proposed acceptance checks, not completed test results.
- Offline conflict queue currently reports conflicts but does not provide a dedicated resolution UI; FR-15 is only partially operational from a user-workflow perspective and should be tracked as a follow-up.
- Offline catalog create/edit/delete, user-management writes, and image upload are excluded from current offline support and are not incorrectly traced as offline features.
- Browser support, performance, accessibility conformance, backup, and recovery thresholds are open decisions and require additional measurable requirements before full verification.
