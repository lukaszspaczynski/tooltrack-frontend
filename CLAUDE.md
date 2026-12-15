# ToolTrack Frontend — working notes

The web client for ToolTrack, the construction item catalog. It is read on a
phone, on site, by people wearing gloves: mobile-first, large controls, no
screen that needs a horizontal scroll.

Vite + React + TypeScript + Mantine, talking to the Node API in the sibling
`Backend/` directory. There is no server of its own — this is a static bundle.
Owned by CurmudgeonLabs; a public repository.

- **Product decisions:** `docs/CONCEPT.md` in the Backend repository is the source of truth; `docs/CONCEPT.md` here holds the client-only decisions. Never change the author's decisions without consent. List them with `grep -n '^##' docs/CONCEPT.md`, read one with `grep -n '^### 1.2' docs/CONCEPT.md`.
- **Process: [`docs/WORKFLOW.md`](docs/WORKFLOW.md)**: decision rights, branches (`develop`, `main`, `release/*`), review by risk, the agent contract. Status and questions live in the Backend checkout (WORKFLOW 5). When the author says "continue", pick the next `autonomous` issue. Product work goes through `/idea`, `/concept` and `/plan` in separate sessions.
- **Code map:** [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Notes per area (importing, cards, cases, photos, organizer, settings, the two languages, conventions) are in `.claude/rules/` and load with the files they describe.

## Conventions

- Files, code, comments, commits, issues and PRs: English; the interface is Polish through `t()`. Conversation with the owner: Polish.
- Never add AI attribution: no `Co-Authored-By` trailers, no "Generated with Claude Code" lines.
- Branch from `develop` and PR into it; never push to `main` or `develop` directly.

## Things to leave alone unless asked

- The capability model and `RequireCapability`.
- `api/client.ts` being the only place that calls `fetch`.
- The URL as the source of truth for the list view.

These are CONCEPT 1.1–1.3.

## Commands

- **Gate:** `.githooks/gate <sha>` (the scoped gate; the base comes from `scripts/base-ref.sh`); the orchestrator runs it beside the review, `pre-push` skips an already green sha.
- **While working:** `node --import tsx --test <changed *.test.ts> src/i18n/catalog.test.ts` for the changed area only.
- `npm run typecheck`, `npm run lint`, `npm run format`; `npm test` and `npm run build` are the comprehensive checks.
- `npm run dev` with the backend up (`cd ../Backend && npm run db:up && npm run dev`).
- `npm run api:types` / `npm run api:types:check`: the API schema from `docs/openapi.json` in `TOOLTRACK_BACKEND_DIR`, else `../Backend` (`scripts/api-types.mjs`, Node only, no POSIX shell needed).
