---
paths:
  - 'src/**'
  - 'package.json'
  - 'tsconfig*.json'
  - '.prettierrc.json'
  - '.oxlintrc.json'
---

# Conventions, tests and verification

The **Two languages** section referred to below is `.claude/rules/i18n.md`. The gate, related tests and comprehensive checks are in `docs/WORKFLOW.md` (Agent contract).

## Conventions

- Prettier: single quotes, no semicolons, width 100. `npm run format`.
- Mantine components and props first; a CSS file only when a component cannot
  express it. No second styling system, no utility CSS framework.
- Polish in the interface, English in the code. Users are a Polish building
  crew; identifiers, types and comments stay in the language of the API. Every
  phrase a person reads goes through `t()` — see **Two languages** below.
- `verbatimModuleSyntax` is on: a type-only import must say `import type`.
- Comments explain why. The wording of a label is not worth a comment; the
  reason a field is dropped when empty is.

## Tests

`npm test` runs `node:test` over `src/**/*.test.ts` — pure modules only
(`listParams`, `presentation`), the same runner as the backend. There is no
vitest, no jsdom and no component test: the parts worth testing here are the
pure ones, and a rendering test suite would be a second toolchain to keep
alive. If a component ever holds logic worth testing, move the logic into a
`.ts` file next to it and test that.

## Verification

```bash
npm run typecheck
npm test
npm run lint
npm run build     # the real check that every import resolves
```

For anything that touches a screen, also run it: `npm run dev`, with the
backend up (`cd ../Backend && npm run db:up && npm run dev`). Vite proxies
`/api`, so the session cookie is first-party and CORS never enters the picture
in development.

When the API changes, `npm run api:types` rewrites `src/api/schema.d.ts` from
`../Backend/docs/openapi.json` (or the checkout in `TOOLTRACK_BACKEND_DIR`) — the file `api/contract.ts` checks our own
types against, so a field that moved shows up as a typecheck failure naming it.
Nothing runs it for you and nothing can: its input is in the other repo and is
itself written by hand there, by `npm run openapi:build`. Both are VS Code
tasks in their own window, along with `api: types check`, which asks whether
the committed file still matches instead of quietly making it match.
