---
paths:
  - 'src/features/items/caseSpec*.ts'
  - 'src/features/items/components/LabelSlotPanel.tsx'
  - 'src/features/items/components/ItemForm.tsx'
  - 'src/features/items/components/ItemCard.tsx'
  - 'src/features/items/pages/ItemDetailPage.tsx'
  - 'src/features/items/listParams.ts'
---

# Cases

There is no boxes screen. A case is a card, so it is read on the catalog screen
like every other one — `features/cases/` is gone, and with it a list, a card, a
form, two modals and a set of URL parameters that were all a second version of
what `features/items/` already had. The **Rodzaj** filter is how somebody sees
the boxes and only the boxes, and it is a link like every other filter.

What is genuinely only a box's lives on the item screens, behind
`item.kind === 'case'`:

- `components/LabelSlotPanel.tsx`, drawn on the detail page for a case and not
  for anything else. The sizes go in and out one at a time, immediately, and
  the server refuses a drill one with `ITEM_IS_NOT_A_CASE`.
- two composed lines in the card's own fields — `caseSpec.ts` reads
  "450 × 322 × 126 mm" out of three parameters, which is the one thing the
  parameter panel cannot do for itself. A box shows those where a machine shows
  its serial number and category.
- the delete confirmation names the **arrangements** that would cascade away
  with the box, which a person cannot weigh without the list.
- the suggestions search for the **name** rather than brand-and-model: a box's
  name usually carries its maker already, and its model is the range it stacks
  with.

`ItemForm` offers `case` as a third kind. It has to: editing a box through a
form that only knew about tools and appliances would have turned it into a tool
on save.
