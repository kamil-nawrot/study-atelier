# 0356. Let the comparison empty the note

- Status: accepted
- Date: 2026-12-02

## Context and problem statement

[ADR-0355](0355-pick-the-note-like-a-value-and-hide-the-wikidata-id-in-the-comparison.md) shows the learner's note and the album's description as two cells and keeps the note from ending up empty: unticking one cell while the other is not ticked ticked the other one. The owner asked why a note may not stay empty ([ATL-878](https://linear.app/kamil-nawrot/issue/ATL-878)). The rule only guarded an existing note against one click, while every list of the same view can lose all its own items, with the save bar naming them before saving.

## Decision drivers

- One rule for the whole view, as in [ADR-0349](0349-pick-the-values-to-keep-in-the-comparison-with-an-album-version.md).
- The save bar says what will be removed before anything is saved.

## Considered options

1. Keep the note from ending up empty (ADR-0355).
2. Let the two cells be ticked independently, so unticking both empties the note.

## Decision outcome

The owner chose option 2 on 2026-12-02.

- The two cells are independent: both ticked add the description at the end of the note, only the description replaces the note, only the note keeps it, and neither empties the note.
- An unticked own note shows in the save bar as "Usuniesz: Twoją notatkę", whether it is replaced or emptied.

### Consequences

- Good: the note works like the lists of the view, and a learner can drop a note they do not want.
- Bad: a note can be emptied by mistake; the save bar names it before saving.

This replaces the rule of ADR-0355 that the note cannot end up empty; the rest of it stands.

## More information

Requirement R-364 in [requirements](../product/requirements.md), issue [ATL-878](https://linear.app/kamil-nawrot/issue/ATL-878).
