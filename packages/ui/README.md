# @study-atelier/ui

Shared Svelte components and styles for study-atelier, documented in Storybook ([ADR-0013](../../docs/decisions/0013-component-library-with-storybook.md)).

## Use in the app

```svelte
<script lang="ts">
	import '@study-atelier/ui/styles.css';
	import { Button } from '@study-atelier/ui';
</script>

<Button variant="primary">Save</Button>
```

Icons come from Lucide and are always drawn through `Icon` ([ADR-0017](../../docs/decisions/0017-ui-icons-from-lucide.md)):

```svelte
<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import { Icon } from '@study-atelier/ui';
</script>

<Icon icon={Search} size="sm" />
```

`styles.css` loads the token variables, fonts and base styles (margin reset and text roles) once, in the root layout. Set `data-theme="light"` on the root element for the light theme; dark is the default.

Components have English default texts. The app sets its own once for the whole app, in the root layout (and in the setup file of its tests):

```svelte
<script lang="ts">
	import { setUiMessages } from '@study-atelier/ui';
	import { m } from '#lib/i18n/index.ts';

	setUiMessages(m.ui);
</script>
```

Patterns for using the components are in [ui-patterns.md](../../docs/guidelines/ui-patterns.md).

## Components

Every exported component has a row here; a pull request that adds a component adds its row.

### Actions and forms

| Component      | Purpose                                                                                                                                                                                                                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`       | Outline button with a heavier bottom edge; `primary` is filled, one per view; `danger` for deletes; a link with `href`; `icon`, and `compact` shows only the icon on a phone and requires an `aria-label`                                                                                        |
| `AddButton`    | The add action of a module's top bar: a `primary` link with `plus` and the label; not shown below 768 px, where the app's bottom bar adds                                                                                                                                                        |
| `TextButton`   | Small underlined text action without a frame, read as part of a line ("Wyczyść filtry", "Zwiń wszystkie"); `inline` drops the inline padding for a column of texts, `danger` colours a delete                                                                                                    |
| `Form`         | Form without browser validation; shows the form error at the top and focuses the first invalid field on submit                                                                                                                                                                                   |
| `FormActions`  | Bar fixed to the bottom of the screen with a form's actions                                                                                                                                                                                                                                      |
| `TextField`    | Labelled input with hint, error, password reveal, an `action` button beside the input, an `inside` snippet within its outline (the "p.n.e." block), `required` (a muted asterisk and `aria-required`) and a read-only `filling` state with `FillingLines`                                        |
| `TextArea`     | Labelled multi-line input with hint, error, the overlay scrollbar and a read-only `filling` state with `FillingLines` and a `fillingNote`                                                                                                                                                        |
| `SearchField`  | Search input with a clear button, labelled for assistive technology only                                                                                                                                                                                                                         |
| `Select`       | Labelled single choice from a fixed list on the native `select`, with hint and error; `icon` stands before the chosen text, `compact` takes the 14 px of a button from 768 px, `hideLabel` hides the label, `iconOnPhone` shrinks it to its icon below 768 px                                    |
| `SearchSelect` | Labelled single choice from a long list, filtered as the learner types (combobox); `create` lists actions offered below the list for a name that is not on it                                                                                                                                    |
| `ValueField`   | Category values as removable tags with a suggestion list (combobox); one value with `single`, shown as text in the input with a clear button, at most `max`, `required`, `labelHidden`, `marked` (values shown with "nowa wartość" beside them), a read-only `filling` state with `FillingLines` |
| `Checkbox`     | Labelled checkbox; `children` replaces the text `label` when the label holds links                                                                                                                                                                                                               |
| `Switch`       | Labelled on/off switch (a native checkbox with `role="switch"`), for a setting that governs other fields                                                                                                                                                                                         |
| `ChoiceTiles`  | Single choice shown as tiles with an icon (era, artwork type), as a radio group; `clearable`                                                                                                                                                                                                     |
| `ToggleTiles`  | Several choices shown as tiles with a count, for filters and type choices; `narrowColumns` below 600 px                                                                                                                                                                                          |
| `ToggleTag`    | Pressable tag with an optional count and an optional tint of its pressed state, for filters and options                                                                                                                                                                                          |
| `StepSelect`   | Levels chosen in steps ("Epoka › Okres › Styl"); a step presses every step above it; `lg` tiles                                                                                                                                                                                                  |
| `FilePicker`   | Button over a hidden native file input, with `accept`, handing over the picked file                                                                                                                                                                                                              |
| `Turnstile`    | Cloudflare Turnstile check of a sign-in form, shown only while Cloudflare asks the user; nothing without a `sitekey`; `getToken()` waits for the token, `reset()` after each submit, `language` for the challenge                                                                                |
| `FieldMessage` | Hint or error line under a field, optionally a polite live region                                                                                                                                                                                                                                |
| `NotesEditor`  | Notes with formatting and links to values and artworks, edited as Markdown (TipTap)                                                                                                                                                                                                              |

### Messages and overlays

| Component       | Purpose                                                                                                                                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Alert`         | Status message with a coloured label bar: `danger`, `warning`, `success`                                                                                                                                        |
| `EmptyState`    | What a view or a part of a page shows while it has nothing yet: the icon, an optional title, a sentence and an action, centred                                                                                  |
| `LoadFailure`   | What a page shows instead of its content when it is not found or failed to load, with a button back                                                                                                             |
| `Toast`         | Short confirmation floating above the content and above a bar of the app at the bottom (`--bottom-inset`); disappears after 5 s; the newest message replaces the old one                                        |
| `Dialog`        | Modal over the scrim with title, body and footer actions; full screen on a phone; `small` for confirmations                                                                                                     |
| `ImageCredit`   | The credit of an image behind a `copyright` icon in the top left corner of a stage or a passe-partout (`tone="mat"`)                                                                                            |
| `Popover`       | Text-like trigger that opens a card on click, hover or focus                                                                                                                                                    |
| `PopoverCard`   | The card of a `Popover`, of a glossary term in notes or of a timeline event; `interactive` holds links, `boundary` keeps it sideways within an element; content that loads holds it hidden with `popoverHold()` |
| `PopupButton`   | Button that opens a panel under it (role `dialog`), closed by a click outside, Escape or `close()`                                                                                                              |
| `Tooltip`       | One short line above, below or to the left of a control, on hover and keyboard focus                                                                                                                            |
| `LoadingScreen` | Full-screen first load: the logo mark with strokes in its window                                                                                                                                                |
| `ProgressLine`  | Thin stroke along the bottom of the top bar while a navigation loads                                                                                                                                            |
| `FillingLines`  | Faint text-sized lines that hold a field's place while it is being filled                                                                                                                                       |
| `Primer`        | Faint strokes laid across an image window while the image loads                                                                                                                                                 |

### Text and structure

| Component       | Purpose                                                                                                                                                                                                                                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PageHeader`    | The opening of a view under the top bar: the lead and a hairline under it; `aside` (a count) stands level with the lead, `actions` stand at the top right; not shown below 768 px                                                                                                                                         |
| `Section`       | Text section with a heavy left edge (spine)                                                                                                                                                                                                                                                                               |
| `Disclosure`    | Collapsible group with a heading, a count and a chevron (native `details`); `muted`, `plain`, `lazy`                                                                                                                                                                                                                      |
| `Tabs`          | Row of text tabs under a hairline that switch what a view lists; a tab with `end` stands at the right edge; the selected tab joins a framed panel, which drops its bottom padding and border around a `FormActions` bar; below 768 px the tabs lose the box (a thick line under the selected one) and the panel its frame |
| `Tag`           | Flat tag with `#` prefix; optional remove button                                                                                                                                                                                                                                                                          |
| `Count`         | Number in a small filled box, always in the UI font                                                                                                                                                                                                                                                                       |
| `MetaLine`      | Short details in one line (author and year, number of artworks and date) with a spaced, hidden "·" between them; from `parts` or a `text` split at " · "                                                                                                                                                                  |
| `Notes`         | Read-only notes from Markdown, with links to values and artworks and marked glossary terms                                                                                                                                                                                                                                |
| `Icon`          | Lucide icon in the shared style: `xs` (16 px), `sm` (20 px) or `md` (24 px)                                                                                                                                                                                                                                               |
| `PageScrollbar` | The overlay scrollbar of the page, mounted once in the root layout; `{@attach overlayScrollbar()}` gives a scrolling element its own ('y', or 'x' for a row)                                                                                                                                                              |

### Artworks and brand

| Component       | Purpose                                                                                                                                                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ArtworkTile`   | An artwork on the wall: image or placeholder, title, authors, date, record number, era mark and heart; `compact` for two columns on a phone: the title in two lines at most, the authors and the date on lines of their own |
| `ArtworkImage`  | Artwork image with `srcset`, loading primer and a message when it fails                                                                                                                                                     |
| `CappedPicture` | An image capped at `--picture-max-height`; when the cap makes it narrower than its frame, it stands on a `StageBackdrop` in an 8 px passe-partout                                                                           |
| `StageBackdrop` | The blurred copy of an image under a stage, veiled by `--color-stage-bg`                                                                                                                                                    |
| `Meter`         | Thin bar that fills with the share of a maximum, read by screen readers as a meter with its label                                                                                                                           |
| `NoImage`       | Placeholder for an artwork without an image: the catalogue cross at 4:5, or filling its container                                                                                                                           |
| `Frame`         | Passe-partout frame for artworks: `list` or `view` size                                                                                                                                                                     |
| `Logo`          | The mark with the wordmark                                                                                                                                                                                                  |
| `LogoMark`      | The passe-partout mark alone, with content for its window                                                                                                                                                                   |

## Commands

| Command              | What it does                                                                                         |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| `pnpm storybook`     | Start Storybook at http://localhost:6006                                                             |
| `pnpm tokens`        | Regenerate `src/lib/styles/tokens.css` from `design/tokens.json`                                     |
| `pnpm check`         | Check that `tokens.css` is current and type check                                                    |
| `pnpm lint`          | Prettier check and ESLint                                                                            |
| `pnpm test`          | Run unit tests (Node) and component tests (Chromium) once with Vitest                                |
| `pnpm test:coverage` | Run the tests once and measure coverage of `src/` into `coverage/` (report in `coverage/index.html`) |
| `pnpm build`         | Build the static Storybook into `storybook-static`                                                   |
