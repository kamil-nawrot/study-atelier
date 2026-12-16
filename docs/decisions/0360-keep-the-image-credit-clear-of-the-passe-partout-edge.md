# 0360. Keep the image credit clear of the edge of the passe-partout

- Status: accepted
- Date: 2026-12-16

## Context and problem statement

[ADR-0254](0254-show-the-image-credit-behind-an-icon.md) put the image credit behind a `©` icon: in the top left corner of a stage, and on a passe-partout on a translucent round badge. The visual audit of December 2026 ([ATL-895](https://linear.app/kamil-nawrot/issue/ATL-895)) found it stuck to a corner in places. On a phone a tall image of the artwork view reached under the row of stage icons, so the `©`, the palette and the pin count stood on the frame of the passe-partout. On a portrait the round badge almost touched the edge of the image. Should the two looks become one, and how?

## Decision drivers

- The `©` never looks stuck to the image or its frame.
- The icons the owner is used to keep their places.

## Considered options

- The badge on the image everywhere, the stage included.
- The plain icon outside the image everywhere, the form and portraits included.
- Two places kept, under one rule of clearance.

## Decision outcome

Chosen option: "two places kept, under one rule of clearance", by the owner.

- The `©` never touches the edge of a passe-partout.
- On a stage the `©` stays a plain icon in the top left corner. On a phone the stage of the artwork view leaves room above the passe-partout for its row of icons, so a tall image does not reach under them.
- On an image (`tone="mat"`) the `©` itself has a translucent background, 12 px from the corner of the image, in place of the larger round badge.

### Consequences

- Good: no icon of the stage stands on the frame of a tall image, and the `©` on an image is smaller and further from the edge.
- Bad: on a phone a tall image of the artwork view is 24 px shorter.
