# UI Specification

**Product:** CS Catering website and Admin Desktop App  
**Version:** 1.0 · **Prepared:** 2026-12-13

## 1. Visual direction

The interface uses a premium catering identity: dark charcoal/forest green surfaces, warm gold highlights, white text on dark sections, light neutral content panels where appropriate, serif display headings, and sans-serif body text. The desktop admin login uses the existing buffet photograph at `Admin Desktop App/Assests/Elegant Buffet with Grilled Chicken.png`.

### Core palette

| Token | Value | Use |
|---|---|---|
| Forest green | `#10231C` | Desktop login and admin dark surfaces |
| Deep green | `#172C23` | Panels and secondary green surfaces |
| Gold | `#D6A52C` (site stylesheet may use nearby legacy gold values) | Active state, primary actions, accents |
| White | `#FFFFFF` | Text on dark surfaces |
| Light gray | `#F3F5F2` | Neutral/panel backgrounds |
| Muted text | Context-specific gray/green | Secondary copy and labels |

## 2. Typography and iconography

- Display/brand headings: Cinzel or a compatible serif fallback.
- Body, labels, buttons: Inter or a compatible sans-serif fallback.
- Icons: Font Awesome where loaded; essential controls also need readable text/accessible labels.
- External font/icon delivery may be unavailable offline; system fallbacks must preserve usable layout.

## 3. Shared navigation/header

`assets/css/header-standard.css` defines shared site and desktop-dashboard headers:

- Standard header height: 86 px.
- Standard navigation control height: 44 px.
- Header content is vertically centered; logo target is 48 px.
- On narrow widths, navigation stays in a single fixed-height bar and can scroll horizontally rather than expanding into extra rows.
- Active route uses the gold treatment; inactive items retain dark surface contrast.
- Website pages do not display admin navigation. Electron-only code adds Admin dashboard and Sign out to the desktop app’s website-style pages for a verified admin.

The dedicated desktop login is a split layout and does not use the standard site navigation: left 45% photo with dark overlay and curved gold divider; right 55% forest-green login area.

## 4. Page specifications

### Public home

Header navigation, catering hero, primary event action, rental/store actions, informational sections, and footer. The desktop Electron shell uses this as the post-login landing page; an admin-only dashboard entry is supplied by the desktop navigation layer.

### About

Shared header, brand hero, story image/text, values/service sections, and customer call-to-action. Top navigation must remain above hero content and clickable.

### Rentals

Shared header, rental hero/content, searchable/filterable inventory cards, price and availability, and event booking entry points.

### Store

Shared header, store banner, searchable product grid, cart dialog, checkout dialog, delivery-area selection, payment options, and WhatsApp handoff.

### Account

Shared-height top navigation, login/register tabs, account fields, signed-in profile form, save feedback, and continuation link. In the Electron renderer, the continuation label is “Continue application”; bottom Sign out is hidden because sign-out is in the desktop home top bar. The hosted website retains its account sign-out control.

### Event booking/request pages

Shared-height header; multi-step booking form with progress rail; clear current step, validation messages, rental quantity controls, summary and confirmation. My Requests uses status badges, booking reference, date/guest information, and a View details action.

### Desktop admin login

- Split screen: image 45%, form side 55%.
- Existing buffet photo fills the left pane with `cover`; use the local relative path from `ui/admin-login.css` to `../Assests/...`.
- Branding includes CS Catering, “CATERING MANAGEMENT SYSTEM”, Admin Login heading, and management description.
- Login/Register tabs, email/password controls, password visibility toggle, sign-in action, and clear status/error message.
- Inputs have visible labels, rounded corners, gold focus/active treatment, and comfortable spacing.

### Desktop admin dashboard

Shared header; dashboard account/sign-out toolbar; tabs for Rental items, Cleaning products, Users, Delivery areas, Events; panels with forms, lists, stock controls, status text, and refresh actions. Offline state and pending/conflict counts appear in the dashboard status banner.

## 5. Interaction states

- **Default:** readable contrast, clear active route, no control overlap.
- **Hover/focus:** visible interactive state; keyboard focus cannot depend only on color.
- **Active tab:** gold/contrasting selected state plus `aria-selected` where tabs are used.
- **Loading:** in-place text or status indicator without collapsing layout unexpectedly.
- **Success/error:** announced status text using `role=status`/`aria-live` where implemented; errors identify the affected operation.
- **Offline:** persistent status banner identifies offline state and queued/conflicted work.
- **Disabled:** controls indicate unavailable operations during saving or when functionality requires an internet connection.

## 6. Responsive and accessibility requirements

- Keep the 86 px header height consistent across pages. Allow horizontal nav scrolling on narrow viewports.
- Form labels must be programmatically associated with fields; icon-only buttons require accessible name/title.
- Preserve keyboard operability and visible focus indicators for links, tabs, form actions, and dialogs.
- Do not rely on color alone for event status or errors; include status text.
- Ensure overflow does not hide form actions or login controls at the supported Electron window size (minimum configured width 960 px) or common browser widths.
- Respect reduced-motion preferences for decorative transitions where practical.

## 7. UI acceptance checklist

- Header height and button height match across website pages and desktop dashboard at the same viewport.
- Desktop admin login uses the existing image and the correct relative asset path.
- All form actions, tabs, navigation links, and sign-out paths are visibly interactive and keyboard reachable.
- No overlapping text/icons, clipped buttons, or horizontal page scrolling at the configured desktop size.
- Offline status and conflict state remain understandable without inspecting developer tools.
