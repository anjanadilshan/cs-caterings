# CS Catering Admin Desktop App

Electron desktop application with its own CS Catering admin pages in `ui/`.

The app opens its separate admin sign-in page first. After an approved admin
signs in, the app opens the home page; an Admin dashboard tab in the desktop
app's navigation opens rental inventory, cleaning products, user access,
delivery areas, and event booking management. It shares the project's Supabase
configuration and public site assets, but its admin HTML, CSS, and JavaScript
are separate from the customer website.

## Offline data

The desktop admin dashboard caches rental and cleaning inventory, event booking
requests, and delivery locations in the browser's local IndexedDB database
(`cs-catering-admin-local`). After an administrator signs in and opens the
dashboard online once, the app can reopen the cached dashboard while offline.
Rental and cleaning stock counts, event approvals/deletions, and delivery area
changes are saved locally and sent to Supabase when connectivity returns. A
change is held for review if the corresponding cloud record changed since it
was cached; the app does not silently overwrite that cloud change.

Adding/editing/deleting catalog products (including photo uploads), user access
management, and first-time admin sign-in still require an internet connection.
The desktop data cache is local to the Electron profile on this computer and is
not an encrypted database file.

## Run locally

From this folder, install the Electron development dependency and start the app:

```sh
npm install
npm start
```

Run it from the project checkout so the referenced `user-login` and `assets`
folders are available alongside `Admin Desktop App`.
