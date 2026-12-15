---
paths:
  - 'src/features/items/components/ImportItemModal.tsx'
  - 'src/features/items/components/RefreshFromPageModal.tsx'
  - 'src/features/items/components/ManualPanel.tsx'
  - 'src/features/items/useImportSources.ts'
  - 'src/features/manuals/**'
  - 'src/api/manuals.ts'
---

# Importing from a shop

`features/items/components/ImportToolModal.tsx` is the other way a card starts:
paste the address of a product page and it arrives with its parameters and its
photographs already on it. The button sits beside **Dodaj** on the catalog
screen, because typing from the plate and reading off the page the item was
bought from are the same errand.

The dialog names the shops it can read before asking for anything —
`GET /api/items/import/sources`, through `useImportSources`, which every screen
that offers them shares. It is asked again each time one opens: the list grows
whenever the server learns a new shop, and it was once cached for an hour,
which meant a tab left open since before that went on offering the old two. So
the answer to "why was my link refused" is on the screen that refused it, and
it is today's answer. The same check runs here and on the server: here
so nobody waits for a round trip to be told, there because that is where it is
true.

It says out loud that the import takes a while. Sixteen photographs are sixteen
files fetched, converted and stored, which is around a dozen seconds — a
spinner with nothing beside it is a spinner somebody thinks has hung.

On success the screen goes straight to the new card. The point of importing is
to look at what came in and correct the one field the shop had wrong.

The library screen, `features/manuals/`, is to that panel what the photo
library is to a gallery: every document the catalog holds, with the cards that
keep each one, searchable by the item as well as by the title — a file called
"Instrukcja obsługi" is findable only by the machine it is for. It hangs under
**Narzędzia** in the menu, because a manual is something an item comes with, the
same way a maker is something it has.

Deleting there is deliberately not the bin on a card. The panel's bin means
"not on this item"; the library's means "not in the catalog", so it takes the
file off every card at once and the confirmation names them.

Adding works from either place. On the library screen it asks **which item**
first and will not send anything without one: a document with no item is one
nobody will ever look for, and the rule that clears unused files would treat it
as an orphan. The picker shows the model beside the name, because a shelf of
cards called "Sekator akumulatorowy" is told apart by that and nothing else.

`RefreshFromPageModal` is the same errand done by somebody else: the maker
corrected a spec, added a manual, renamed the model. It starts from the card's
own **`referenceUrl`** and says what it will overwrite before it does — two of
those lines are destructive, since the parameters and the documents are cleared
and written again rather than merged, a hand-typed parameter included. What it
will not touch is listed beside it: the name, the serial number, the condition
and the photographs.
