---
paths:
  - 'src/features/organizers/**'
  - 'src/api/organizers.ts'
  - 'src/api/labels.ts'
---

# Organizer

`features/organizers/` answers "what is in box 4". The same division as items
and cases — a list of cards, a detail page behind each, and a wizard for making
one — plus the label screen described below.

The card is a link and nothing else. Everything that changes an arrangement —
the fields, adding an item, taking one out, deleting it — lives on the detail
page, so a gloved thumb scrolling the list cannot press any of it. Its picture
area is four tiles across, wrapping downwards: the case first, outlined, then
every item. Not a scrolling strip, because a card that hides half its contents
sideways hides them for good.

`CasePicker` and `ItemPicker` are shared by the wizard and the detail page, so
the two cannot drift apart about what a case or an item looks like. The item
picker lists only `inOrganizer=false` — an item lies in exactly one place, and
the server refuses a second with a 409 rather than moving it, so offering one
that is taken would be offering to fail.

On the detail page the fields are a form with Save, while items go in and out
immediately — a link is its own fact and the server has no draft to hold it in.
The number may be left empty when creating, and then the server takes the next
free one.

A case's delete confirmation asks `organizers?caseId=…` while it is open and
names what would go with the box. An arrangement is not obviously part of a
case, so it has to be said before the person agrees.

`LabelsPage` is the fourth screen and the submenu under **Organizer**: every
label anybody has generated, whichever arrangement made it. It is to the label
panel on the detail page what the photo library is to a card's gallery — the
panel answers "what has this arrangement produced", this one answers "what have
we printed" — and like the library it has tick boxes, a select-all and a batch
action, because the reason to open it is that a box changed and half a shelf of
stickers is stale. The action is a redraw rather than a delete: a label is never
edited, it is drawn again from the options it was kept with, so the only thing
that changes is the file behind the tile.

`labelDefaults.ts` is what a label says when nobody has said otherwise: both
contents lines left empty so the server works them out, the models as the
caption where any item has one, as many pictures as the shape holds, and the
logos on a number label. The wizard starts from it and the **Uzupełnij
brakujące** button sends it unchanged.

What that button fills is the whole matrix: every place on the case crossed
with every template, minus what has been drawn. A place is not done once it has
a sticker — the number is read across a workshop and the contents with the box
in your hands, and a box wants both. The match is on the size and the template
rather than on the slot id, because a label carries its own size and a case
cannot have two places of the same size. Without the shared module "the
defaults" would be two sets of rules that agree until one of them is edited.

Next to the pager sits **Wszystkie (n)**, which drops the paging and puts the
whole result on one page. It is there because a selection is about what is on
the screen — a tick on a row nobody can see would print on the sheet — so
gathering thirty labels for one print sheet means seeing thirty at once. The
state is `all=1` in the URL like every other list setting, and the API's own
ceiling of 200 is what "all" asks for, which is also the most labels one sheet
will draw. `n` is therefore what the screen can show and not what exists: past
the ceiling the count line says so and the way back to the pages stays put,
since that is where the rest is read.

That rule is kept by narrowing rather than clearing: `keepVisibleSelection`
runs while rendering and drops whatever is not on the screen, so turning the
page, filtering, and the back button all behave without anybody remembering to
call a reset — and widening the view, the one case where the ticked rows are
still there, keeps them.

The selection is also what **Arkusz do druku** prints: one A4 with all of them
ganged onto it, which is what a batch is printed from — the per-label PDF has a
margin and crop marks, and thirty margins is most of a sheet of paper. That
button is a link rather than a call, because the answer is a file to look at,
and it is offered to everyone: the sheet writes nothing, so ticking labels is
not editing them. Only the redraw asks for `catalog.write`.

`labelListParams.ts` puts its filters in the URL like every other list, and it
also holds `refreshBatches`: the API redraws fifty at a time, a page of ticks
can be more, and somebody who ticked everything asked for everything. The
batches go one after another — each one draws PDFs, so firing them together
would be a queue on the server disguised as parallelism.
