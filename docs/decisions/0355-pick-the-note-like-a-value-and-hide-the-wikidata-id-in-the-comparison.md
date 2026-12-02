# 0355. Pick the note like a value and hide the Wikidata id in the comparison

- Status: accepted; the rule that the note cannot end up empty is superseded by [0356](0356-let-the-comparison-empty-the-note.md)
- Date: 2026-12-02

## Context and problem statement

[ADR-0349](0349-pick-the-values-to-keep-in-the-comparison-with-an-album-version.md) gives the comparison with an album version large cells to pick a value and checkboxes for the items of a list. Two rows stayed apart from that rule ([ATL-878](https://linear.app/kamil-nawrot/issue/ATL-878)):

- The album's description is one small checkbox, "Dopisz na końcu notatki", with its label above the whole text. On a phone it squeezes a long text into a narrow framed column, and it looks like nothing else in the view. The learner's own note cannot be replaced, only added to.
- Both comparisons, of two artworks and of an artwork with its album version, end with a "Wikidata" row that shows a bare identifier such as Q131397. It tells the learner nothing, and nothing can be picked in it.

## Decision drivers

- One rule for the whole view, as in ADR-0349.
- The learner sees what the note will hold after saving.
- A note is never lost by a single click.
- The comparison shows what the learner can read and judge.

## Considered options

For the description:

1. The description as a large cell with the check mark in its corner, like the cells of a single field.
2. The description as plain text with a button under it, "Dopisz do Twojej notatki", which turns into "Dopisane do Twojej notatki".
3. The description with a line at its left edge and a switch "Dopisz na końcu notatki" under it.

For the Wikidata row: keep it, or leave it out of both comparisons.

## Decision outcome

The owner chose option 1 on 2026-12-02 from mockups on the real view, and asked for the own note to work the same way.

- The learner's note and the album's description are two large cells, each with the check mark in its top corner, the same cells as a single field. The note is ticked when the view opens; the description is ticked only when the learner's note is empty (ADR-0349).
- Both ticked: the description is added at the end of the note, as before. Only the description ticked: it replaces the note. Only the note ticked: the note stays.
- The note cannot end up empty: unticking the own note while the description is not ticked ticks the description, so the note is replaced; unticking the description while the own note is not ticked ticks the own note again.
- A replaced note shows in the save bar as "Usuniesz: Twoją notatkę". The cells are buttons with `aria-pressed`, named "Zachowaj swoją notatkę" and "Weź opis z albumu do notatki".
- The Wikidata row is left out of both comparisons. The Wikidata id is not lost: it travels with the images of the artwork and the album version, not with this row.

### Consequences

- Good: the note works like every other field of the view, and it can be replaced, not only added to.
- Good: the description reads at the full width of its column, also on a phone, without a label above it.
- Good: the comparison shows only what the learner can read.
- Bad: a note can still be replaced by mistake; the save bar names it before saving.
- Bad: the learner no longer sees whether the two artworks share their Wikidata item.

This replaces the checkbox of the description and the Wikidata row in ADR-0349, and the Wikidata row of the comparison of two artworks in [ADR-0347](0347-offer-curated-albums-of-artworks-to-take-into-the-atelier.md); the rest of them stands.

## More information

Requirement R-364 in [requirements](../product/requirements.md), issue [ATL-878](https://linear.app/kamil-nawrot/issue/ATL-878). The mockups are in the project files under `porownanie-poprawki/`.
