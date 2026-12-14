# One Demo (client UAT)

Frontend-only preview of the member and admin experience. **No Laravel, database, or blockchain.**

## Open in browser (XAMPP)

1. Build once:

   ```bash
   npm install
   npm run build:one-demo
   ```

2. Visit:

   `http://localhost/demo/public/one-demo/index.html`

   (Adjust host/path if your XAMPP document root differs.)

## Local dev

```bash
npm run dev:one-demo
```

Then open the URL Vite prints (usually `http://127.0.0.1:5173/`).

## Flow (client UAT)

1. **Landing** — same marketing site as production (`Welcome` / RACE Network).
2. **Sign in / Register** — any email/password → instant local login (no API).
3. **Member panel** — full sidebar (Dashboard, Swap, ICO, Staking, earnings types, team, withdrawal, wallet, support, …).
4. **Admin** — top strip **Admin sign-in** or `#/admin/login` → any login → full Orchid-style menu (all admin facilities listed; screens use demo data + simulated actions).

Laravel / database are **not** used for this build.