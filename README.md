# cursor_template

A modern full-stack starter template, preconfigured for [Cursor Cloud Agents](https://cursor.com/docs/cloud-agent).

- **Web** — [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org) + [Vite](https://vite.dev)
- **Server** — [Express](https://expressjs.com) + TypeScript REST API
- **Tooling** — npm workspaces, ESLint, Vitest

The sample app is a small **Task Board**: the web app talks to the API to
list, create, complete, and delete tasks.

## Prerequisites

- Node.js `>= 20` (the template is developed on Node 22)
- npm `>= 10`

## Getting started

```bash
npm ci        # install all workspace dependencies
npm run dev   # start the API (:3001) and web app (:5173) together
```

Then open http://localhost:5173. The Vite dev server proxies `/api/*`
requests to the Express server on port `3001`.

You can also run the two services independently:

```bash
npm run dev -w server   # API only, on http://localhost:3001
npm run dev -w web      # web only, on http://localhost:5173
```

## Common commands

| Command             | Description                                        |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Run the API and web dev server together            |
| `npm run build`     | Type-check + build both workspaces                 |
| `npm run lint`      | Lint both workspaces with ESLint                   |
| `npm run typecheck` | Type-check both workspaces with `tsc --noEmit`     |
| `npm test`          | Run the Vitest suites in both workspaces           |

Each command also works per workspace, e.g. `npm test -w server`.

## API

Base URL: `http://localhost:3001`

| Method   | Path              | Description            |
| -------- | ----------------- | ---------------------- |
| `GET`    | `/api/health`     | Health check           |
| `GET`    | `/api/tasks`      | List tasks             |
| `POST`   | `/api/tasks`      | Create a task          |
| `PATCH`  | `/api/tasks/:id`  | Update title/completed |
| `DELETE` | `/api/tasks/:id`  | Delete a task          |

Tasks are stored in memory, so they reset when the server restarts. Swap
`server/src/tasks.ts` for a real datastore when you build on the template.

## Project layout

```
.
├── .cursor/environment.json   # Cursor Cloud Agent environment
├── server/                    # Express + TypeScript API
│   └── src/
├── web/                       # React + Vite + TypeScript app
│   └── src/
└── package.json               # npm workspaces + root scripts
```

## Cursor Cloud Agents

`.cursor/environment.json` installs dependencies with `npm ci` and starts two
terminals (`server` and `web`). See [AGENTS.md](./AGENTS.md) for agent-facing
guidance.
