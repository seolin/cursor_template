# AGENTS.md

Guidance for AI agents working in this repository.

## Repository overview

`cursor_template` is an **empty Cursor Cloud Agent template**. The tracked tree is intentionally minimal (currently only `README.md`). There is no application source, package manager lockfile, Docker Compose stack, or CI workflow until you add them.

## Cursor Cloud specific instructions

### Services

| Service | Required | Notes |
|---------|----------|--------|
| *(none)* | — | No dev servers, databases, or background processes are defined in this repo. |

### Lint / test / build / run

No project scripts exist yet. When you add a stack, document the canonical commands here and in `README.md`. Until then:

- **Lint:** N/A
- **Test:** N/A
- **Build:** N/A
- **Run:** N/A

### Startup / update script

The VM **update script** is a no-op (`true`) because there are no dependencies to refresh. After adding `package.json`, `requirements.txt`, `go.mod`, etc., change the update script in `.cursor/environment.json` (if used) or via **SetupVmEnvironment** to match your package manager (e.g. `pnpm install`, `pip install -r requirements.txt`).

### Git workflow

Agents should use normal Git on `main` (or feature branches per your team policy). Remote: `origin` → `https://github.com/seolin/cursor_template`. No pre-commit hooks or Husky are configured in this template.

### Adding a real product

When populating this template:

1. Add source and a lockfile for your package manager.
2. Document install, lint, test, and dev-server commands in `README.md` and update this file’s Cloud section.
3. Replace the update script with dependency refresh only (not `docker compose up` or `npm run dev`).
