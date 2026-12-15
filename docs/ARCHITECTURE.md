# Architecture

How the ToolTrack web client is put together. Product decisions: `docs/CONCEPT.md` here and in `tooltrack-backend`; notes per area: `.claude/rules/`.

## Shape of the code

```
src/
├── api/                 The whole HTTP surface. Nothing else calls fetch.
│   ├── client.ts            request(), ApiError, the base URL
│   ├── types.ts             The contract, mirroring Backend/docs/api.md
│   └── auth.ts photos.ts settings.ts items.ts users.ts
├── i18n/                What the interface says, in Polish and English
│   ├── lang.ts              Plural rules, dates, the language itself. Pure.
│   ├── catalog.ts           The English side, keyed by the Polish phrase
│   ├── index.ts             t(), tCount(), tDate(), and the store they read
│   ├── useLanguage.ts       How React subscribes to it
│   ├── I18nProvider.tsx     Remounts the tree on a change
│   └── AccountLanguage.tsx  Adopts the language the account remembers
├── session/             Who is signed in and what they may do
│   ├── SessionContext.ts    The context, the hook, the query key
│   ├── SessionProvider.tsx  Resolves /auth/me once for the whole app
│   └── RequireCapability.tsx  Route guard
├── features/<domain>/
│   ├── pages/               One folder-level file per route
│   ├── components/          Domain components used by those pages
│   └── *.ts                 Pure helpers, with tests next to them
├── components/layout/   The app shell
└── theme.ts
```

## How it works

- **Capabilities, never roles.** `GET /api/auth/me` returns
  `capabilities: ['catalog.read', ...]`, and every guard, menu item and button
  asks `can('catalog.write')`. One capability covers the whole catalog — items,
  cases and the photos of both — because a viewer who could read an item but not
  the case it lives in would be looking at half a shelf. Comparing `user.role === 'admin'` anywhere would
  be a second answer to a question the server's route policy already answers,
  and the two would drift.
- **The UI only decides what is worth rendering.** The API refuses the same
  calls on its own, so a stale capability list can produce a worse screen, not
  a permission.
- **List state lives in the URL.** `features/items/listParams.ts` is the only
  translation between the address bar and the API query, so a filtered view can
  be sent as a link and the back button works.
- **One fetch wrapper.** `api/client.ts` sends the cookie, parses errors and
  throws `ApiError` with the status. Screens branch on the status: 401 means
  log in, 403 means ask an admin, 409 means a conflict with an existing row.
- **Server state is TanStack Query, not useState.** Cache keys: `['items',
query]`, `['item', id]`, `['item-categories']`, `['users']`, `['session']`.
  A mutation invalidates what it changed — a new item changes the list _and_
  the category list. There is no `['case', id]`: a box is a card, and two cache
  entries for one card would be two answers to "what does it say now".
