---
paths:
  - 'src/features/items/components/AttributePanel.tsx'
  - 'src/features/items/itemAttributeApi.ts'
---

# Item parameters

`components/AttributePanel.tsx` is what a particular machine is: mains voltage,
speed, chuck, weight — a name and a value per row, `n` rows per card. It sits
outside the editing form for the same reason `PhotoPanel` does: a parameter is
added, corrected and removed one at a time and immediately, while the fields of
the card are edited and then saved together.

Every call answers with the whole item, so the panel replaces `['item', id]`
rather than merging a row into what it holds — there is no local list to drift
from the server's. The name input is an `Autocomplete` over
`GET /api/items/attributes`, the names other cards already use, because a
catalog with four spellings of "napięcie sieciowe" cannot be read across.

The value is typed with its unit. "230 V", not 230 with a unit picker: half
these parameters have no unit anybody agrees on — "SDS-plus", "3 tryby" — and
the plate on the machine already says it the right way.

The catalog grid does not show parameters, and `GET /api/items` does not send
them. A card in a grid says a name, a maker and a condition; the spec sheet is
what somebody reads one item at a time.

The address the card was imported from is **not** one of these. It was a
parameter called `Referencja` and it is a field on the card now: every imported
card has exactly one and no card has two, which is the shape of a field — and
on the sheet it sorted among the voltages, where an edit to a row could rename
the thing three screens read by name. It is typed in the card's own form, which
is what lets a card written by hand have the update button too.
