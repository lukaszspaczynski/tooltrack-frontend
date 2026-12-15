---
paths:
  - 'src/features/photos/**'
  - 'src/features/media/**'
  - 'src/api/photos.ts'
---

# Photos

`features/photos/` holds the photo components, and they are not under `items/`
because the media library uses them too. Every one of them takes a
`PhotoOwner` — `{ id }`, and it carried a `kind` as well while a case was a
table of its own and the routes came in two sets. `api/photos.ts` turns it into
`/api/items/7/…` and is the only place that builds one. `PhotoPanel` is the
gallery, and it is the same component on both detail pages; `kind` is passed to
it separately, for the one line of wording that needs it.

A `Photo` is a picture and has no owner; a `CardPhoto` is a picture as one card
shows it and adds `isPrimary`. The same photograph can head one card and sit
fourth on another, so a component that renders a star needs the second type.
In the library a picture carries `owners` — every card showing it — and appears
once however many that is.

`api/photos.ts` is the whole surface: list, upload, import links, promote,
delete, suggestions. The upload is the one call that does not go through
`request()` — it sends a `File` as the body rather than JSON, so it builds its
own fetch. Photo URLs come back as API paths and go through `apiFileUrl()`
before reaching an `<img>`, which is what keeps them working when the API is
not same-origin.

`features/media/` is the library: every photo in the system, with selection and
a batch delete. Its confirmation modal is the point of the screen, not a
formality — it names the cards the selection belongs to, says which are cases
and which are items, and calls out the main photos, because those change what
the grids show.

`CutoutStudio.tsx` is the wand — **wycinanie tła** on screen, because that is
what it does and what every service that does it calls it. It used to say
"wytnij samo narzędzie", which named the half the method does not look at: what
remove.bg and the local script both recognise is the background. The wording
also stopped being true twice over — a card is not always a tool, so the label
had to branch on the kind to say "samą skrzynkę", and that branch is gone with
it.

It shows the method, its parameters, the original and the result side by side,
and a save that only happens when the person says so.

It takes an **owner or null**. A picture on a card is cut out through that
card; a picture on none — a brand's logo, or anything still on the unassigned
shelf — goes through `/api/photos/:id/cutout/…`, and the result waits on the
shelf beside the original. The library used to open nothing at all for those:
the wand was enabled, the studio needed a card, and clicking it did nothing and
said nothing. The method
list is built from what the server can actually run: a method switched off in
settings is not offered, nor is a service whose key is missing, and when
nothing is available the wand is not offered at all. There is no default
method — settings decide which methods exist, the choice for one photo is made
here. Its state is derived during render from the settings query rather than
copied into state by an effect, and the modal is mounted per photo, so there is
nothing to reset.

The backend still has the old one-click cutout endpoint. `api/photos.ts` no
longer mirrors it: the preview-then-commit pair replaced it, and an unused
wrapper is one more thing to keep true.

`ExistingPhotoPicker.tsx` is the fourth way a photo reaches an item, after
upload, URL and search: picking one that already exists. It opens on the
unassigned shelf, because that is what the shelf is for, and offers everything
else behind a toggle — the same picture on two items is allowed and costs a row
rather than a file. The search box applies to the whole library only: an
unattached photo has no item, brand or model to match, so searching the shelf
could only ever empty it. Selection is cleared whenever the list underneath it
changes, and the grid is paginated, because the newest two dozen photos are not
the only ones worth attaching.

When a card knows where it came from — the **`referenceUrl`** an import leaves
in, and a form can be typed into — the suggestions modal offers that page beside
the engines. It is usually the
better answer: the maker's own photographs of this exact machine rather than
ten plausible pictures of something like it, and the one source that cannot
come back with the wrong item. A button rather than a second search box,
because there is nothing to type.

The suggestions modal searches only when its button is pressed. It costs the
server a call to every enabled search provider, so it must never fire on page
load. Each engine contributes up to ten results, so the grid holds more than
ten when several are on — and each tile is tagged with the engine that found
it, because a manufacturer's product shot and a stranger's photo deserve
different trust.
