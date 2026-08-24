# AGENTS.md

Guidance for AI agents working in this repository.

## Repository overview

`cursor_template` is a full-stack starter template using npm workspaces:

- `server/` — Express + TypeScript REST API (in-memory task store)
- `web/` — React + TypeScript + Vite single-page app

The web dev server proxies `/api/*` to the API server, so the two run
together during development.

## Canonical commands

Run these from the repository root:

- **Install:** `npm ci`
- **Dev (both services):** `npm run dev`
- **Lint:** `npm run lint`
- **Type-check:** `npm run typecheck`
- **Test:** `npm test`
- **Build:** `npm run build`

Per-workspace variants use `-w server` or `-w web`, e.g. `npm test -w web`.

## Ports

| Service | Port | URL                     |
| ------- | ---- | ----------------------- |
| web     | 5173 | http://localhost:5173   |
| api     | 3001 | http://localhost:3001   |

## Cursor Cloud specific instructions

- The environment is defined in `.cursor/environment.json`.
- `install` runs `npm ci` (keep it idempotent; commit `package-lock.json`).
- Two terminals start automatically: `server` (`npm run dev -w server`) and
  `web` (`npm run dev -w web`). Do not add dev servers to `install`.
- After changing dependencies, rerun `npm ci` locally so the lockfile stays in
  sync before committing.

## Conventions

- TypeScript everywhere; keep `npm run typecheck` and `npm run lint` clean.
- Add or update Vitest tests alongside behavior changes.
- The task store in `server/src/tasks.ts` is in-memory; replace it with a real
  datastore if you add persistence.
