# Demo Network — static client preview

Frontend-only **Demo Network** SPA (member + admin mock). No Laravel, no blockchain backend in this repo.

## Run locally

```bash
npm ci
npm run dev
```

Open **http://127.0.0.1:5174/** (hash routes, e.g. `#/login`, `#/dashboard`).

## Build

```bash
npm run build
```

Output: `public/one-demo/` — also copied for Render via `frontend/`:

```bash
cd frontend && npm run build
```

## Render

- **Root directory:** `frontend`
- See `render.yaml`

## Source

All app code lives under `one-demo/src/` (including vendored UI copied from the former member shell).