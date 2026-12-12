# PRD — Product Requirements Document

**Product:** CS Catering digital experience  
**Version:** 1.0 · **Prepared:** 2026-12-13  
**Status:** Repository-based product baseline; goals and metrics need business-owner approval.

## 1. Product summary

CS Catering provides an online storefront and event-booking experience for catering customers, paired with a dedicated desktop tool for staff administration. Customers use the website for discovery, account/profile management, rental selection, event requests, and cleaning-product ordering inquiries. Staff use the Electron application to manage inventory and operational requests with limited offline continuity.

## 2. Problem statement

Customers need a clear way to explore service options, submit event details, and track a request. Staff need protected tools for maintaining inventory and handling requests without placing admin controls on the public website. Operations also need key cached data and supported edits to survive temporary network outages on the desktop app.

## 3. Product goals

1. Make current rental and cleaning-store availability understandable to customers.
2. Collect complete event information in a guided, validated booking flow.
3. Keep customer access limited to the customer’s own profile and requests.
4. Centralize administrative work in a separately maintained Electron UI.
5. Preserve supported inventory, booking-review, and delivery changes locally during connectivity loss and synchronize safely afterward.
6. Keep Supabase as the shared cloud source of truth.

## 4. Personas and needs

### Event customer

Wants to compare rental items, provide event details, estimate selected rental costs, submit a request, and later check its status. Needs clear validation and confirmation when the request is received.

### Store customer

Wants to browse cleaning products, build a cart, choose a delivery area/payment option, and send a structured order inquiry through WhatsApp.

### Administrator/operator

Wants protected access to manage rental and cleaning catalog records, adjust stock, manage delivery areas, administer accounts, and review/approve event requests. Needs cached dashboard data and limited offline edits.

## 5. User journeys

1. **Browse:** Home → About/Rentals/Store → inspect products and availability.
2. **Customer account:** register/sign in → maintain contact details → sign out.
3. **Event request:** sign in → complete guided booking steps → select rentals and dietary requirements → submit → receive a reference → track from My Requests.
4. **Cleaning order inquiry:** browse products → build cart → select delivery/payment details → open a WhatsApp order message.
5. **Admin session:** launch desktop app → authenticate approved admin → land on the home page → open Admin dashboard from desktop navigation → manage operations → sign out from the desktop top bar/dashboard.
6. **Offline admin work:** previously verified admin opens cached dashboard → uses supported stock, event, or delivery edits → reconnects → app syncs non-conflicting changes and flags conflicts.

## 6. Scope

### Included

- Public site pages: Home, About, Rentals, Store, customer account, event booking, request listing/details, and confirmation.
- Separate Electron admin login/dashboard UI.
- Rental and cleaning inventory management, user/role management, delivery-area management, and event request review.
- Local IndexedDB snapshots and limited offline outbox synchronization.

### Excluded from current implementation

- Online payment processing and persisted store orders for the WhatsApp flow.
- Offline first-time admin authentication.
- Offline catalog create/edit/delete and photo uploads.
- Offline user/role management.
- Offline quotation editing/issuance or full booking edits.
- Conflict-resolution UI for choosing a winner; current behavior holds conflicting queued changes for review.
- Encryption of the local IndexedDB cache.

## 7. Success measures (proposed; establish baseline/targets)

- Event form completion and successful submission rate.
- Percentage of requests with complete contact, event date, venue, and rental details.
- Time between event request receipt and first admin review.
- Catalog/stock update error rate and stale-stock incidents.
- Percentage of supported offline changes synchronized without conflict after reconnect.
- Number of customer support contacts caused by unclear navigation, availability, or request status.

Target values and analytics collection methods remain to be agreed; no analytics instrumentation is assumed by this document.

## 8. Product requirements and priority

| Priority | Requirement area | Description |
|---|---|---|
| P0 | Access/security | Admin operations are available only through the desktop UI and verified server-side role controls. |
| P0 | Event requests | Customers can submit valid requests and view their own request history/status. |
| P0 | Catalog availability | Public catalog reflects active products and current stock/availability. |
| P1 | Admin operations | Staff can maintain catalogs, delivery areas, users, and event requests. |
| P1 | Offline continuity | Cache dashboard data and queue the supported local edits with conflict checks. |
| P1 | Responsive navigation | Keep a consistent header size and usable navigation across site and desktop pages. |
| P2 | Operational analytics | Add measurable funnel and response-time reporting after metric definitions are approved. |

## 9. Dependencies and launch considerations

- Supabase project, database schema, RLS policies, RPCs, storage buckets, and approved administrator accounts.
- Electron installed and launched from the repository structure described in `Admin Desktop App/README.md`.
- Initial online sign-in/dashboard visit to seed offline data.
- Operational owner for conflict review, data retention, and administrator offboarding.

## 10. Open product decisions

- Define browser/Electron support matrix and minimum versions.
- Define who reviews held offline conflicts and how they are resolved.
- Decide whether local cache encryption or device-level protection is required.
- Define availability, backup, recovery, accessibility, and performance targets.
- Decide whether a future store order should be persisted in Supabase rather than relying on WhatsApp handoff.
