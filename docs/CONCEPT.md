# Concept

ToolTrack is one product in two repositories. **The product source of truth is `docs/CONCEPT.md` in `tooltrack-backend`** (the sibling checkout `../Backend`): what the catalog is, who uses it, and every decision both sides share. This file holds only the decisions that concern the web client alone. Never change the author's decisions without consent.

Each decision is a `### n.m Title status` heading: list them with `grep -n '^##' docs/CONCEPT.md`, read one with `grep -n '^### 1.2' docs/CONCEPT.md`. How the code is laid out is in `docs/ARCHITECTURE.md`.

## 1. Client decisions

### 1.1 Capabilities, never roles accepted

`GET /api/auth/me` returns the account's capabilities, and every guard, menu item and button asks `can('<capability>')`; routes are guarded by `RequireCapability`. The UI only decides what is worth rendering; the API refuses the same calls on its own.

**Why:** comparing `user.role === 'admin'` anywhere would be a second answer to a question the server's route policy already answers, and the two would drift. A stale capability list can produce a worse screen, not a permission.

### 1.2 `api/client.ts` is the only place that calls `fetch` accepted

`src/api/` is the whole HTTP surface. `api/client.ts` sends the cookie, parses errors and throws `ApiError` with the status; screens branch on the status (401 log in, 403 ask an admin, 409 a conflict with an existing row).

**Why:** every request gets the cookie and the same error handling in one place, so screens can branch on the `ApiError` status instead of parsing responses themselves.

### 1.3 The URL is the source of truth for the list view accepted

List state lives in the address bar. `features/items/listParams.ts` is the only translation between the address bar and the API query; the other lists follow the same pattern.

**Why:** a filtered view can be sent as a link and the back button works.

### 1.4 Mantine first, no second styling system accepted

Mantine components and props first; a CSS file only when a component cannot express it. No second styling system, no utility CSS framework.

**Why:** recorded as a convention without a stated reason (the old `CLAUDE.md` "Conventions"); ask the author before changing it.

### 1.5 Polish interface, English code, every phrase through `t()` accepted

The users are a Polish building crew, so the interface is Polish, with English chosen from the header menu. Identifiers, types and comments stay in the language of the API. Every phrase a person reads goes through `t()`; `src/i18n/catalog.ts` holds the English side, keyed by the Polish phrase.

**Why:** the users are a Polish building crew; identifiers, types and comments stay in the language of the API.

### 1.6 No component test toolchain accepted

`npm test` runs `node:test` over pure modules only, the same runner as the backend. No vitest, no jsdom, no component tests. If a component ever holds logic worth testing, the logic moves into a `.ts` file next to it and is tested there.

**Why:** the parts worth testing here are the pure ones, and a rendering test suite would be a second toolchain to keep alive.
