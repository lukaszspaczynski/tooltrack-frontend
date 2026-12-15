---
paths:
  - 'src/features/items/**'
  - 'src/features/brands/**'
  - 'src/api/items.ts'
  - 'src/api/brands.ts'
---

# One card for everything owned

`features/items/` was `features/tools/`. The catalog began as a tool shed and
is not only one: a drill and a washing machine want the same card, so they are
one screen and `kind` says which sort each row is — `tool`, `appliance` and
`case`. The boxes folded in: `catalog.tool_case` and `/api/cases/*` are both
gone.

The filter for it lives in the URL like every other one, so "show me the
appliances" is a link somebody can send. It is deliberately **not** the
category: a category is your own word for a shelf and there are dozens of them,
this is the two the catalog itself behaves differently about. Only a tool goes
in an organizer, and the server refuses the rest with `ITEM_IS_NOT_A_TOOL`.

The **maker is an object** now — `{ id, name, color }`, or null. It used to be
a string on the card beside a pointer at a row, and a form typed the string.
Now the form picks an id, because a typo in free text would otherwise become a
maker, and the colour arrives with the name: a field the makers have had for
months that no card ever showed. It is drawn as a dot beside the name rather
than as coloured text, because the colour identifies and half a palette is
unreadable as type.
