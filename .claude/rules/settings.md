---
paths:
  - 'src/features/settings/**'
  - 'src/api/settings.ts'
---

# Settings

`features/settings/` is one page with two owners: everybody sees their own
engine switches, an admin additionally sees the key fields. The key inputs
start empty and stay empty — the server never sends a credential back — so the
form submits only what was typed. Sending an untouched field would wipe a
stored key.

`components/CutoutSection.tsx` is the second half, and it is deliberately the
same screen as the engines: one card per cutout method, each with a switch and
a key field. An admin decides which methods exist; the method for a given photo
is chosen in `CutoutStudio`. Non-admins see the same list read-only, because
whoever presses the wand should be able to see why a method is missing.

The `['search-engines']` query is also what decides whether the _Znajdź w
internecie_ button is enabled: `usable === 0` means no engine would answer, and
a button that only ever fails is worse than a disabled one.
