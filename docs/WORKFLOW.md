# Workflow

How work happens in the ToolTrack Frontend. Shared rules: `~/CurmudgeonLabs/agent-kit/core/CORE.md`; this file adds only what is specific to the project.

ToolTrack is one product in two public repositories: this web client (`lukaszspaczynski/tooltrack-frontend`) and the Node API (`lukaszspaczynski/tooltrack-backend`, checked out beside this one as `../Backend`). The product's status and the questions for the author live in the Backend checkout (section 5).

## 1. Decision rights

| Level                 | Covers                                                                                        | How                                                                                          |
| --------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Decide alone**      | Implementation, architecture within CONCEPT, tests, refactoring, tooling, bug fixes           | Do it; rationale in the PR description.                                                      |
| **Decide and inform** | Unavoidable refinements of the concept                                                        | Record in CONCEPT marked "Claude's decision", mention in the session report.                 |
| **Ask first**         | Changing a product decision, money, accounts, anything public, irreversible operations, legal | Add to `docs/QUESTIONS.md` in the Backend checkout (section 5), keep working on other tasks. |

## 2. Guardrails (never without the author's go)

Force push or direct push to `main` or `develop`; spending money; accounts and third-party settings; publishing; changing the author's CONCEPT decisions; `--no-verify`; merging a release or hotfix into `main`. The repository is public: no credentials, personal data or private notes in commits, issues or PRs.

## 3. Backlog

GitHub Issues of this repository in milestones. Labels: `autonomous`, `needs-author`, `blocked`, `risk:high`, `idea`. "continue" picks the highest-priority open `autonomous` issue in the current milestone. No pinned issues: status and questions are files (section 5).

## 4. Pull requests and review

Review by risk, reports, task size and parallelism follow CORE §4–§7. Review happens on the local branch before the push; after approval and a green gate, `.githooks/cr-push` pushes, opens the PR with one summary comment and squash-merges (`--no-merge` for anything that needs the author's go). Remove the worktree after merge.

## 4b. Branches and releases

The owner's decision of 2026-12-15: `main`, `develop` and release branches, as in rc-racing (its `docs/WORKFLOW.md` 4b). `develop` is the default branch.

- **`develop`** holds all ongoing work. Feature, fix and docs branches start from `origin/develop` and squash-merge into it with `.githooks/cr-push --base develop`.
- **`main`** holds released versions only and receives only release and hotfix PRs, merged with a **merge commit** (never squash or rebase) by the author. Each merge commit is tagged `v<x.y.z>`.
- **Release:** the orchestrator cuts `release/<x.y.z>` from `origin/develop` (`git push origin origin/develop:refs/heads/release/<x.y.z>`), after the comprehensive checks (Agent contract) pass on that commit; only fixes for that version go on it, each on a `fix/<issue>-<slug>` branch from `origin/release/<x.y.z>`, merged with `.githooks/cr-push --base release/<x.y.z>`. The release PR to `main` is opened with `gh pr create --base main --head release/<x.y.z>` (never `cr-push`, which would rebase the release branch); it needs no issue and no review, as its commits were reviewed. After the author merges it and the tag is pushed, the release branch is merged back into `develop` with a PR merged with a merge commit. The release branch stays: the `release/*` ruleset forbids deleting it, and the tag marks the release.
- **Hotfix:** `hotfix/<issue>-<slug>` from `origin/main`, reviewed by risk, pushed with `.githooks/cr-push --base main --no-merge`; the author merges it with a merge commit and it is tagged. Then `main` is merged back into `develop` by a PR (`gh pr create --base develop --head main`, merge commit).
- **The gate base** (`scripts/base-ref.sh`): the base given to `.githooks/gate` wins (`cr-push` gives `origin/<its --base>`). Without one: `origin/main` for `release/*` and `hotfix/*`, `origin/release/<x.y.z>` for a branch whose upstream is that release branch, and `origin/develop` for every other branch.
- **No direct pushes** to `main` or `develop`: refused by the deny rules in `.claude/settings.json` and by `.githooks/pre-push`, which also refuses any push to `release/*` except creating it at a commit `origin/develop` holds. GitHub rulesets enforce the same on the remote.

## 5. Communication

Both repositories are public, so status and questions are personal, untracked files in the Backend checkout (`~/Projects/ToolTrack/Backend`, listed in its `.git/info/exclude`):

- Questions for the author: `docs/QUESTIONS.md` there, answered in batches.
- End of session: `readme-keeper` on this repository, then the session report in `docs/STATUS.md` there (done, decided alone, needs the author), covering both repositories.

## Agent contract

The generic agents in `~/.claude/agents/` read this section (`grep -n '^## Agent contract' docs/WORKFLOW.md`, then to the next `##`). Keep it short and exact.

- **Product:** ToolTrack web client, the construction item catalog read on a phone on site; Vite + React 19 + TypeScript + Mantine + TanStack Query, a static bundle over the Node API in `tooltrack-backend` (`../Backend`)
- **Gate:** `.githooks/gate <sha>`, base from `scripts/base-ref.sh` (4b) (gitleaks secret scan of the new commits, always; docs-only stops there; otherwise `npm run typecheck`, `npm run lint`, the related tests below, and `npm run api:types:check` when `src/api/` changed; the gate exports `TOOLTRACK_BACKEND_DIR`: as set, else `../Backend` beside the checkout, else `../Backend` beside the main checkout (a worktree), so in a worktree it is found without setting it (otherwise start the gate with `TOOLTRACK_BACKEND_DIR=~/Projects/ToolTrack/Backend`); skipped with a notice when `docs/openapi.json` is not there); the push after approval: `.githooks/cr-push --base develop` (`--base release/<x.y.z>` for a fix to a release branch, `--base main --no-merge` for a hotfix)
- **Comprehensive checks:** the whole `npm test`; `npm run build` (the real check that every import resolves); every touched screen run with `npm run dev` and the backend up (`cd ../Backend && npm run db:up && npm run dev`); `npm run api:types:check` against the current backend (`TOOLTRACK_BACKEND_DIR` points at another checkout). Run on demand before a release is cut (4b) and when a task touches a screen or the API contract. Never in pre-push.
- **Related tests:** `node --import tsx --test <the changed *.test.ts files and the <name>.test.ts beside each changed src file> src/i18n/catalog.test.ts` (the catalog test reads every source file for `t()` phrases, so it runs for any change under `src/`)
- **Decisions:** product: `docs/CONCEPT.md` in `tooltrack-backend`; client-only: `docs/CONCEPT.md` here, `### n.m` headings. Code map: `docs/ARCHITECTURE.md`; area notes: `.claude/rules/*.md` (load by path)
- **risk:high areas:** the capability model and `src/session/RequireCapability.tsx` (with `src/session/`); `src/api/client.ts`, the only place that calls `fetch`; the auth and session screens (`src/features/auth/`, `src/session/`)
- **Review checklist additions:** every phrase a person reads goes through `t()` and has an English entry in `src/i18n/catalog.ts`; guards, menu items and buttons ask `can('<capability>')`, never a role; no `fetch` outside `src/api/client.ts`; list state in the URL through the `*Params.ts` modules; Mantine components and props first, no second styling system; mobile-first: large controls, no screen that needs a horizontal scroll; a mutation invalidates every query it changed
- **Implementation rules:** Prettier (single quotes, no semicolons, width 100; `npm run format`); a type-only import says `import type` (`verbatimModuleSyntax`); comments explain why; tests only for pure modules with `node:test` (no vitest, jsdom or component tests): logic worth testing moves into a `.ts` file beside the component; `src/api/schema.d.ts` is written only by `npm run api:types`, never by hand or by Prettier
- **Languages allowed besides English:** Polish in the interface: the phrases passed to `t()` (the Polish phrase is the key) and Polish UI terms quoted in docs and `.claude/rules/`
- **Branches:** `feat/<issue>-<slug>`, `fix/<issue>-<slug>`, `docs/<slug>`, `chore/<slug>`, from `develop` and squash-merged into it; a fix to a release branch from `origin/release/<x.y.z>`; `hotfix/<issue>-<slug>` from `main`; `release/<x.y.z>` only by the orchestrator (4b)
- **README sections:** default, plus the screenshots in `docs/screenshots/`
- **Project agents:** none
