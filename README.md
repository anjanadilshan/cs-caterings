# cs-caterings

## Project structure

```text
.
├── index.html, about.html, menu.html, store.html   # Main site pages
├── assets/
│   ├── css/                                         # Shared site styles
│   ├── js/                                          # Shared site scripts and Supabase client
│   └── images/                                      # Site images
├── event-booking/                                   # Booking pages, scripts, styles, and SQL
├── user-login/                                      # Customer account pages, scripts, styles, and SQL
├── Admin Desktop App/ui/                            # Separate Electron admin login and dashboard UI
├── logs/                                            # Local diagnostic logs
├── .github/workflows/                               # GitHub deployment workflows
└── .vscode/                                         # Editor settings
```

The four main HTML pages remain in the project root so the existing site URLs stay the same. Customer account files remain grouped in `user-login/`; administrator sign-in and dashboard files live in `Admin Desktop App/ui/` and are only launched by Electron.
