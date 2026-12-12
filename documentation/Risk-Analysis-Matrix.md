# Risk Analysis Matrix

**Product:** CS Catering website and Admin Desktop App  
**Version:** 1.0 · **Prepared:** 2026-12-13

## 1. Scoring

Likelihood and impact use **Low / Medium / High** qualitative ratings. Priority is a planning judgment, not a measured statistical score. Reassess after operational testing and stakeholder review.

## 2. Risks

| ID | Risk | Likelihood | Impact | Priority | Mitigation / response | Owner |
|---|---|---:|---:|---:|---|---|
| R-01 | Local IndexedDB contains profile/session identifiers and business data without application-level encryption. A user with access to the device profile may inspect or alter it. | Medium | High | High | Require OS account/device protection; minimize sensitive cached fields; evaluate encryption and cache expiry; never treat local role marker as server authorization. | Product/security owner |
| R-02 | An admin role may be revoked in Supabase while a previously verified desktop session is offline. The cached marker can permit access to stale local data until reconnection. | Medium | High | High | Limit offline scope; revalidate as soon as online; define maximum offline authorization age and revocation process; document local-cache threat model. | Security/database owner |
| R-03 | An offline change conflicts with cloud data. The queue currently holds the conflict but offers no complete compare/resolve/retry workflow. | Medium | High | High | Provide an admin conflict-resolution screen with local/cloud values, explicit choice, audit record, and retry; until then, instruct operators to inspect cloud state before manual recovery. | Admin product owner |
| R-04 | Connectivity loss occurs while `event_bookings` and child rows are inserted in separate requests, leaving a partial booking if child inserts fail. | Medium | High | High | Move submission to a transactional server function/RPC; add compensating cleanup or idempotent retry; verify recovery of partial records. | Backend owner |
| R-05 | Outbox retry/replay may duplicate or partially apply multi-step changes, especially replacement of delivery areas or events with cascaded child records. | Medium | High | High | Make sync operations idempotent; record operation IDs and completion state; use transactions/server RPCs; add retry and interruption tests. | Backend/Electron owner |
| R-06 | External CDN-loaded Supabase JS, fonts, or icons may fail or be delayed offline, preventing first-time sign-in or changing layout. | High | Medium | Medium-High | Bundle/version client assets for production desktop; provide clear online/offline startup messages; retain local CSS/font fallbacks. | Desktop maintainer |
| R-07 | Supabase RLS policies or RPC definitions drift from assumptions in the UI, causing access failures or unintended data exposure. | Medium | High | High | Treat SQL as versioned deployment artifact; review policies/RPCs for every admin operation; run role-based security verification on staging and production changes. | Database/security owner |
| R-08 | Desktop application depends on sibling folders and project-relative paths; running a packaged app or moving folders can break images, UI, SQL-backed client configuration, or offline data access. | Medium | Medium | Medium | Define a packaging strategy; include UI/static resources in build; use packaged-resource paths; smoke-test installed builds. | Electron maintainer |
| R-09 | Store checkout creates a WhatsApp message rather than a recorded order/payment transaction; staff/customer may assume submission was completed when WhatsApp did not open/send. | Medium | Medium | Medium | Label the action as an inquiry/handoff, confirm the user must send the message, and define a future persisted order workflow if business requires fulfillment tracking. | Product owner |
| R-10 | User and booking PII may be exposed through screenshots, printed bills, logs, or local cache retention. | Medium | High | High | Restrict device/account access; avoid logging PII; define retention and secure disposal; keep bill printing intentional and protect printed copies. | Operations/privacy owner |
| R-11 | Inventory availability may change between customer selection and booking submission. | High | Medium | Medium-High | Keep server-side availability validation (currently implemented for rental lines); show clear rejection and let customer revise quantities; consider reservation/locking policy if needed. | Backend/product owner |
| R-12 | Responsive header/navigation or embedded fonts/icons regress between public pages and Electron routes. | Medium | Medium | Medium | Keep one shared header stylesheet; add viewport/page acceptance checks; test keyboard focus, horizontal scroll, and Electron navigation after CSS changes. | UI maintainer |

## 3. Immediate treatment priorities

1. Establish recovery and resolution behavior for held offline conflicts.
2. Verify event booking submission atomicity and duplicate/retry behavior.
3. Define desktop session revocation behavior during prolonged offline use.
4. Decide whether desktop dependencies must be bundled for reliable offline startup.
5. Confirm production packaging, PII retention, and device-security requirements.

## 4. Residual-risk note

This matrix is a source-based initial assessment. It does not represent a penetration test, privacy assessment, operational incident review, or formal safety/security sign-off. Owners and mitigations require approval by the project stakeholders.
