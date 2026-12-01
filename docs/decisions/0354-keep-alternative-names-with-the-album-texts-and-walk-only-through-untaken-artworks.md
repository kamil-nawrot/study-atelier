# 0354. Keep alternative names with the album texts and walk only through untaken artworks

- Status: accepted
- Date: 2026-12-01

## Context and problem statement

The review of 0.27 found four places where the albums of [ADR-0347](0347-offer-curated-albums-of-artworks-to-take-into-the-atelier.md) work differently from what it says, or leave a gap it does not cover ([ATL-876](https://linear.app/kamil-nawrot/issue/ATL-876)):

- The alternative names of an album value are kept in the text file of a language, while ADR-0347 lists them in the language-neutral `album.json`.
- The add page of an album takes the entries from its address. After the walk, "Back" in the browser, or a reload in the middle of the walk, opens the artworks already taken again as new add forms, so the learner can save duplicates.
- When the app cannot tell which album artworks the atelier holds, the gallery ticks every artwork and the walk opens add forms for all of them.
- Picking an atelier artwork by hand ([ADR-0353](0353-pick-an-atelier-artwork-by-hand-while-adding-from-an-album.md)) and saving the comparison moves the link of an artwork taken from another album entry to this one, so the other album shows it as not taken. A comparison with an album that is not listed, such as the sample album in production, could still be opened by its address.

## Decision drivers

- ADR-0347: an artwork the learner already has is never offered as new, and nothing is added silently.
- Alternative names are words of one language, like the names they stand for.
- A withdrawn or unlisted album changes nothing in an atelier, and only the notice of a newer revision goes.

## Considered options

1. Change the code to match ADR-0347 everywhere, including moving the alternative names to `album.json`.
2. Keep the alternative names with the texts, record that, and close the gaps of the walk in the code.

## Decision outcome

Chosen by the owner: option 2.

- The alternative names of values, terms, figures and artworks stay in the text file of each language (`pl.json`). This supersedes the part of ADR-0347 that lists them in the language-neutral file.
- The walk through an album leaves out every entry the atelier already holds (taken from that entry or matched by its Wikidata id), whatever the address says, and returns to the gallery when nothing is left. Ending the walk replaces the add page in the browser history.
- When the atelier check fails, the gallery shows the error, ticks nothing and cannot add, and the add page shows the error instead of starting the walk.
- The picker of the walk refuses an artwork already taken from another album entry and says so; the learner picks another artwork or goes back to the form.
- The comparison with an album version and the album notice on an artwork page read only albums listed for the learner.

### Consequences

- Good: an album cannot bring the same artwork twice through ordinary navigation, and a failed check cannot either.
- Good: the link of an artwork to its entry changes only through the album it came from.
- Bad: an artwork taken from one album cannot be linked to the same artwork in another album; it can still be compared by hand in "Porównaj".

## More information

- Review report: `/mnt/project-files/review-0.27/raport.md` (outside the repository).
