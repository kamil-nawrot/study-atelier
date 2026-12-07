# Changelog

All notable changes to study-atelier are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [0.27.0] - 2026-12-07

The learner can start from curated albums of artworks and add them one by one, adding an artwork finds more images, and the comparison of two versions of an artwork lets the learner pick what to keep.

### Added

- "Albumy" in the menu lists curated albums of artworks ("Wenus paleolityczne", "Malowidła naskalne"); an album gallery shows what the atelier already holds and marks similar artworks, and the ticked artworks are added one by one through the artwork form, with the album's own images and a "Wersja z albumu" entry on the artwork.
- The last step of an album adds its glossary terms, figures, events and Kartoteka values, and an empty or small wall points to Albumy.
- While adding from an album, a similar artwork from the atelier opens as a comparison, or the learner picks one by hand, and in "Porównanie" the learner picks the values to keep, including the note (which can also be emptied); the Wikidata ID is hidden there.
- An artwork shows more images from its Commons category, and an artwork Wikidata misses is searched on Polish Wikipedia, also by spelling variants.

### Changed

- Image suggestions show only confident matches.
- "Ustaw jako główne" stands under the image with the hints in one line, and the image no longer jumps when it appears.
- The rows of the comparison with an album version are aligned under the two images.
- Long field names wrap in the details panel of an artwork, and the Kalendarium event panel opens and closes with an animation.
- Internal: README rewritten, a decision on not adding museum collections as image sources for now, a clearer error of the data model tool, and a code review of the version with its fixes.

### Migrations run on production

1 migration runs on production with this release and changes no existing data: `20261207190000_album_entries_and_images` adds the empty columns `album_entry` and `album_revision` to `artworks` and `album_image_path` to `artwork_images`, relaxes one check of `artwork_images` to allow an album image, and replaces `save_artwork`, `review_session`, `symbol_atlas` and two trigger functions; the 0.26.2 app keeps working because the new columns are optional.

## [0.26.2] - 2026-12-03

Two windows saving the same exhibition no longer take the app down.

### Fixed

- A save over an exhibition already saved in another window is reported with an error the API does not retry; before, the API retried it without end, which filled the database connections and stopped every request. An exhibition whose editor was closed takes no more changes, and failed saves are tried again at growing intervals up to 5 minutes.

### Migrations run on production

1 migration runs on production with this release and changes no data: `20261203120000_report_exhibition_conflicts_without_retries` replaces `save_exhibition` with the same arguments and reports a save over a newer revision with the code `PT409` instead of `40001`. The 0.26.1 app does not recognise the new code, shows the save as failed and tries it again after 10 seconds, until the page is reloaded.

## [0.26.1] - 2026-11-23

Figures in the glossary get their life years, a country and a portrait, an entry no longer needs a category, and the Kalendarium stage fills the screen.

### Added

- A figure has "Lata życia", "Kraj" and a portrait, shown on its page, and its form calls the description "Notka biograficzna" and the other names "Znana również jako"; the forms of an author and a figure show the image on the same stage as the artwork form.
- A term or a figure can be saved without a category, and the glossary list filters them under "Bez kategorii".

### Changed

- The Kalendarium stage reaches the bottom of the screen, its lanes share the room, and the filter tags stay in one line with "+n" for those that do not fit, so the axis no longer moves.
- The event panel of Kalendarium stands at the right edge of the window, as high as the stage, like "Informacje" in the artwork view.
- On a wide screen the action bar of the artwork, author and figure forms spans the image and the fields.

### Fixed

- Choosing a period or a style in the Kalendarium filters tints its chip instead of adding a dot that pushed the next chips to another line.
- The hover of the glossary lists fills the space between two dividers, as in Kartoteka.
- A figure without a category finds only articles about people on Wikipedia, and deleting a figure removes its uploaded portrait at once.

### Migrations run on production

2 migrations run on production with this release and change existing data in one place: `20261122220000_glossary_entries_without_a_category` adds the column `kind` of `glossary_entries`, sets it to `figure` for the entries with a figure category, lets `category` be empty, and replaces `review_session`, `extra_round` and `import_atelier` with the same arguments. `20261122200000_glossary_figure_details` adds the life years, country and portrait columns of `glossary_entries` and replaces `unused_images`. The 0.26.0 app keeps reading the glossary, but cannot add a figure until it reloads.

## [0.26.0] - 2026-11-20

Archiwum and Zaplecze are polished after their first use, every list and form gets a tidier layout, Kalendarium opens an event in a side panel, the glossary keeps its figures on a tab of their own, and the style question returns to the recognition of an artwork.

### Added

- "Wyczyść Archiwum" empties the whole Archiwum, artworks and exhibitions together, from one button in its header.
- Zaplecze remembers images that stopped loading and lists them among the missing data, and the counts, a search and a calmer layout help to go through the list; "Poprawiaj po kolei" goes over the whole list.
- "Otwórz w kartotece" in the value cards of an artwork leads to the value's page in Kartoteka.
- Kartoteka groups authors and events by era, and sorts them, periods and styles "Od najstarszych" or "Od najnowszych".
- Own fields have a form page of their own, can be closed lists that take new values only in Kartoteka, and their values can be deleted.
- Słowniczek has a tab "Postaci" with figures sorted into categories (ruler, patron, artist, scholar, sacred figure, myth), a category "Ikonografia" and dividers between letters.
- Kalendarium shows an event in a side panel and opens an artwork preview after the same hover delay as other cards; event names appear on the axis only where they fit.
- The artwork form shows the image on a stage that stays still while the form scrolls.
- Required fields are marked, "p.n.e." is a block at the end of the year input, and a field with one value shows it as text.

### Changed

- The wall sorts by date of creation in both directions, the grouping popover fits its hint, and the loupe in Porównanie works on low-resolution artworks and centres its caption.
- The loupe zooms in proportion to the wheel or trackpad movement, so it is smooth on high resolutions.
- Archiwum shows dates and counts the same way for artworks and exhibitions, and the deleting text of an exhibition is clearer.
- The style question is part of the recognition of an artwork again instead of a card of its own, so existing style cards are removed.
- Polish across Kartoteka, Kronika (search, order, trips, warning about a place in another country), Słowniczek, Kalendarium, Wystawy and the forms of an artwork and an author portrait: leads, counters, spacing, search placeholders and the text counter of long fields.
- Internal: conventions of form fields recorded in the design system, a code review of the version with its fixes, and the working rules moved from project memory into the docs.

### Fixed

- The lower rows of the menu no longer shift between the open and the collapsed state.
- Old exports with an "Osoba" glossary entry import again, a closed list no longer calls a chosen value missing, a Kalendarium preview no longer stays open, and "Poprawiaj po kolei" with a search no longer opens a page outside its queue.
- A browser spec of the artwork page failed at random; it no longer does.

### Migrations run on production

7 migrations run on production with this release and change existing data in two places: `20261120090000_style_question_back_in_recognition` deletes the review cards of the style question (the schedule of artwork and date cards stays) and `20261120120000_glossary_figures` moves the glossary category "person" to "scholar". The others add the column `broken_at` of `artwork_images` with its trigger, the column `closed` of `artwork_fields`, and replace `card_index`, `review_round`, `review_session`, `record_review`, `review_round_counts`, `review_round_size`, `extra_round` and `import_atelier`; `fill_style_cards` and `next_style_card` are dropped.

## [0.25.0] - 2026-11-17

Weak spots get a place of their own: any question can be flagged "Do poprawki" and fixed later in Zaplecze, terms, symbols and the dates of Kalendarium events come back at the pace of the learner's memory, and the map opens a crowded group without a tangle of lines.

### Added

- "Do poprawki" on every review question and in the views of an artwork, a term and a symbol opens "Co poprawić?": the item and a reason, such as "Obraz jest nieostry albo zły" or "Definicja jest niejasna albo błędna", with an optional comment. "Pomiń to pytanie i wstrzymaj je do poprawki" skips a broken question and holds it until it is fixed; a flag already set can be changed or withdrawn.
- Zaplecze, under Archiwum in the menu with the number of flags: "Twoje flagi" and "Braki danych" (artworks without a style, year or image, terms without a definition), "Popraw" to open the item's form at the field, "Poprawiaj po kolei" to go through them one after another, and "Oznacz jako poprawione" with "Cofnij". Every form shows the flags of its item.
- Questions about the dates of Kalendarium events ("Pytanie dodatkowe z Kalendarium") on the year slider: "Kiedy miało miejsce to wydarzenie historyczne?", and for a period by turns "Kiedy zaczęło się…" and "Kiedy skończyło się…". "Pytania z Kalendarium" in Ustawienia turns them on with 1–3 questions, and the round summary adds "Trafione daty z Kalendarium:". A wrong date can be flagged with "Data jest błędna".
- The artwork relation "Znajduje się w" / "Ma w sobie" for a work inside another artwork without being its part, such as a painting in a chapel.

### Changed

- Glossary terms and symbols have review cards of their own: due ones come first and new ones fill the places left, and "Liczba pytań w sesji" goes up to 5 for them.
- No review comes back later than a year after the last answer.
- On the map a group of more than 6 cities zooms in until it splits; a smaller one fans out with each city on the side of its own place, the other circles faded and a disc under the fan.
- Internal: the notes editor loads only where it is used, paged reads, page snapshots on SvelteKit 3, the data model generated in CI, more component tests, and a code review of the version with its fixes.

### Fixed

- Note link suggestions did not open in the notes of a new artwork; they do now.
- A few held artworks could take a small atelier below the 20 artworks a round needs and stop its reviews; held ones no longer count against it.
- "Cofnij" in a toast now stays while the keyboard is on it.

### Migrations run on production

11 migrations run on production with this release and change no existing data. They add the tables `learner_flags`, `extra_cards` and `extra_review_log`, the profile columns of the event questions and the relation kind `inside`, and the functions `save_flag`, `flag_count`, `extra_round` and `record_extra_review`; they replace `review_round`, `next_style_card`, `note_link_labels`, `set_place_point` and `import_atelier` with the same arguments, so the 0.24.1 app keeps working with them. `record_extra_review` gains a sixth argument with a default.

## [0.24.1] - 2026-11-16

The review counter ends the day at zero again, the confused-pair question fits the screen, and the poster editor shows just the image.

### Fixed

- The number beside "Powtórki" in the menu stayed at 10 with the style, year and order questions on, also right after the day's round, because new style questions had no daily limit. A round with no artwork left to recognise now holds only the style cards due today, so the counter reaches 0 and the free round opens.
- The images of the confused-pair question no longer run past the top edge of the screen.
- The poster dialog shows only the image in a steady frame next to its controls, without the exhibition title and meta line.

### Migrations run on production

1 migration runs on production with this release and changes no existing data: `20261115130000_new_style_questions_only_with_recognition` replaces `review_round` with the same arguments and result, so the 0.24.0 app keeps working with it.

## [0.24.0] - 2026-11-15

Reviews learn from the history of each artwork: one answer a day schedules it, the style gets its own card, new questions ask about confused pairs and relations, and the round has one number in the menu and on the review start. Exhibitions get a poster, and pins add symbols and terms on the spot.

### Added

- Reviews ask about pairs of authors or styles the learner confuses: "Autorem którego z tych dzieł jest …?" or "Styl którego z tych dzieł to …?" with one artwork of each side by side, until the pair is told apart on three different days ("Poprawnie rozróżnione pary:").
- Reviews ask about relations between artworks ("Częścią jakiego dzieła jest …?") and between a pupil and a teacher ("Kto był nauczycielem autora tego dzieła?"), counted as "Poprawnie wskazane powiązania:".
- The style of an artwork has its own review card, so a missed style no longer brings a known artwork back the next day ("Poprawnie dopasowane style:").
- An exhibition has a poster: "Zmień afisz" in the edit bar opens "Afisz wystawy" to choose the artwork and image, crop it by dragging, zoom it and tone it with five sliders. The list of exhibitions, Archiwum and "Na N wystawach" show it.
- A pin adds what is missing straight away: "Dodaj symbol „…”", "Dodaj znaczenie „…”" and "Dodaj pojęcie „…”" open a small dialog over the pin, also in the artwork edit form. The toolbox of the exhibition editor adds a missing symbol or term the same way and puts it in the exhibition.
- The empty view of Wystawy has "Dodaj pierwszą wystawę".
- New hidden exhibits in Ekspozycja: "Mucha Giotta" for swatting the painted fly that lands on one in a hundred artwork images, and "Tablice przymierza" for reading the terms or the privacy policy to the end.

### Changed

- Only the first answer of the day about an artwork schedules it; a repeat in the same day is practice and no longer counts a second lapse.
- The review question comes from the artwork's own history: a new or forgotten artwork gets the recognition quiz asked least recently, a known one a flashcard until the detail or the typed title is due.
- The round holds the questions about artworks (recognition, style, date and order) and the side topics (glossary, symbols, notes, pairs, relations) come on top. "Powtórki" in Ustawienia have a switch and a count of 1, 2 or 3 for each extra question, and "Szacowanie daty" and "Ustawianie w kolejności" apart.
- The number beside "Powtórki" in the menu and the review start count the whole round: "Na dziś zaplanowane masz {n} pytań o dzieła", with the line of recognition, new, style, date and order questions under it.
- A missed extra question comes back at most twice in a session, like an artwork, and its answers are shuffled.
- Review questions on a phone: text answers stay at the bottom above "Następne", the order shows a gold number on a tapped tile, and the answers drop their key column.
- Relation labels describe the record whose card shows them: "Jest uczniem", "Jest nauczycielem", "Jest kopią lub reprodukcją", "Jest częścią".
- The app no longer speaks in the first person: "To dzieło wróci jeszcze w tej sesji.", "Link wysłany", "Nie udało się zapisać. Kolejna próba za chwilę." and the other texts of sign-in, saving and reviews.
- Sliders are drawn in the app's own gold in every browser and are easier to grab on a touch screen.
- Internal: the whole review plan lives in the database, CI runs every SQL test, a steadier spec, and a code review of the version with its fixes.

### Fixed

- With "Szacowanie daty" or "Ustawianie w kolejności" on and nothing to recognise, the menu counter stayed at 1–2 all day and "Zacznij" did nothing; the round is now empty and the free round opens.
- Closing "Nowe pojęcie" or "Nowy symbol" of a pin without adding left the field waiting; it is now released.

### Migrations run on production

13 migrations run on production with this release. Three change existing data: `20261115000000_first_answer_of_the_day` marks every review answer after the first of its artwork and day as practice and stores the last rating of each card; `20261115020000_style_review_card` creates the style cards from the first style answer of each day; and `20261115070000_artwork_questions_in_the_round` splits `review_time_questions` into the year and order switches, renames `review_note_questions` to `review_notes_on` and adds the switches and counts of the extra questions. The others add columns and functions for confused pairs, the review plan, the exhibition poster and the two hidden exhibits, and replace `record_review`, `review_session`, `review_counts` and `private.exhibit_values`. Since migrations run before the deploy, the 0.23.1 app fails to load the preferences and to start a review until the 0.24.0 app is deployed a few minutes later: it reads the dropped column and calls `review_session` with the removed `time_questions` argument.

## [0.23.1] - 2026-11-14

Exhibitions can show symbols from the atlas, and two new hidden exhibits wait in Ekspozycja.

### Added

- A block "Symbol" in exhibitions shows a symbol of the atlas in a framed card with the lens of its main detail and its meanings, or one meaning picked in "Znaczenie", and links to the atlas when viewing. "Słowniczek" of "Przybornik" starts with "Dodaj jako": "Pojęcie" or "Symbol", with "Szukaj symbolu".
- New hidden exhibits in Ekspozycja: "Arka Kirchera" for one exhibition with a block of every kind, and "Gniazdo Nechusztana" for two different symbols with the same meaning, each shown on its own artwork.

### Changed

- The page of a city puts its places directly under its notes, the names of places outside cities line up with the cities in the tab "Miejsca", and the place rows of a city stand centred with their count.
- Internal: the map, the town search, the review and the glossary load less, Ekspozycja no longer recounts hidden exhibits already found, stricter `pnpm wait-ci` and guard hook, steadier specs, and a code review of the version with its fixes.

### Fixed

- Edits made in an exhibition while it was being saved could be lost on leaving the editor; they are now saved.
- "Fontanna di Trevi" counted a trip and a visit of its own days as two returns to an artwork; it now needs two sightings at least 30 days apart.
- The back arrow of a visit led to "Wystawy" after saving an edit; it now leads to the list of visits.
- Suggestion lists in a dialog, such as the contexts of a symbol meaning, were clipped and scrolled badly; they now lie over the dialog.

### Migrations run on production

6 migrations run on production with this release and change no existing data: `20261114150000_trevi_fountain_thirty_days_apart`, `20261114190000_kircher_ark_exhibit`, `20261114200000_pelican_serpent_exhibit`, `20261114210000_skip_found_hidden_exhibits` and `20261114220000_fix_the_0_23_1_review_findings` replace `private.exhibit_values`, and the second and third add the two hidden exhibits to the catalogue; `20261114180000_exhibition_symbols` lets an exhibition document hold a symbol block. The 0.23.0 app keeps working with them: it reads the same functions, and until it is replaced a few minutes later it shows the two new exhibits by their codes, hidden.

## [0.23.0] - 2026-11-14

The atelier learns to see connections and places: an atlas of symbols, relations between artworks and between artists, a map of where the artworks are, trips in Kronika, and places grouped by country and city.

### Added

- The glossary has a tab "Symbole", your own atlas of symbols: a symbol has meanings with contexts (a person, a term), a main detail and its details from the artworks on a time axis "Przez wieki". A pin can mark a symbol and its meaning, "Przypisz detale" ticks the details of a meaning at once, and symbols are listed on the pages of values and persons.
- Reviews ask about symbols: "Co przedstawia ten detal?" and "Do kogo należy ten atrybut?", counted in the round summary as "Poprawnie rozpoznane symbole:".
- Typed relations between artworks ("Studium lub projekt do", "Kopia lub reprodukcja", "Inna wersja", "Część", "Nawiązuje do", "Powiązane z") and between authors ("Nauczyciel", "Uczeń", "Pod wpływem", "Współpraca", "Rodzina"), picked in the forms and shown in "Powiązania" on the artwork and author pages.
- An author has a country.
- "Mapa dzieł" over the wall opens a drawn map of the cities of your artworks, gold where you have seen an artwork in person, with the filters "Wszystkie", "Chcę zobaczyć" and "Widziane na żywo"; a click on a city opens its panel with its places, "Pokaż w Kartotece" and "Pokaż na ścianie".
- The binoculars next to the heart mark an artwork as one you want to see in person ("Chcę zobaczyć na żywo"); the wall filters by it, and a visit that holds the artwork clears the mark.
- Kronika logs a trip ("Podróż") to a city over several days next to museum visits: it preticks the artworks of the city, its visits stand under it, and a visit in its days is linked to it.
- A place has its city: the field "Miasto" in the place form suggests your cities and the towns of a bundled catalogue (also by their English and original names, "London" finds Londyn), a starter museum gets its city at once, and a place in a city takes its country and its spot on the map from the city.
- The tab "Miejsca" of Kartoteka is a tree of countries and cities with their places, folded like the eras, with "Miejsca bez kraju" at the end, and a city has its page with "Miejsca w tym mieście" and every artwork of the city.
- New exhibits in Ekspozycja: "Czaszka zwycięzcy" for symbols, "Sieć Arachne" for relations, "Muszla pielgrzyma" for artworks seen after marking them, and the hidden "Sztaluga van Eycka" for three generations of masters.

### Changed

- The starter list of museums keeps only collections of art under one naming rule, with the Polish museums of art added; a place named like a museum's former name or common alias gets its details too.
- Statystyki count trips apart from visits.
- The loupe works on every image, so any pin can keep a view; the glossary and the exhibitions always show their search and add from their tabs like Kartoteka.
- The tab "Miejsca" no longer sorts "Według kraju", as the tree is the division by country.
- Internal: migrations run before the app is deployed, CI can be run by hand, a stricter guard hook and `pnpm verify`, the wrong answer of a quiz is logged, and a code review of the version with its fixes.

### Fixed

- Restoring an export failed when a place was named like a museum alias; it now imports.
- The import of an export was offered to an atelier that held symbols or exhibitions and then failed; it is now offered only to an empty atelier.
- Deleting a symbol whose main detail was a bare pin failed, the main detail could not be unset, and saving a pin or "Przypisz detale" could clear the meaning of a pin.
- A visit lost its link to a trip shortened after it, and a city with trips could change its type and leave its trips unsaveable.

### Migrations run on production

24 migrations run on production with this release. Most add tables, columns and functions for symbols, relations, trips and the city of a place (`20261112150000_symbols`, `20261112200000_artwork_relations`, `20261113050000_trips_in_the_chronicle`, `20261113210000_city_of_a_place` and the others), and the exhibits are added to the catalogue. Four change existing data: `20261112170000_place_points_and_want_to_see` gives the starter museums their points, copies them to the places taken from the list and drops "Newgrounds"; `20261112190000_museum_catalogue_review` reviews the starter list (removes non-art entries, renames the rest under one rule, adds 23 Polish museums, renames `english_name` to `alias`) and renames a place taken from a renamed entry when it still has the old name; `20261113220000_city_of_a_starter_museum` stores the nearest town of each starter museum; and `20261112155000_symbol_points` adds the point events of existing symbols. Since migrations run before the deploy, the 0.22.0 app keeps working with them, except its list of starter museums, which reads `english_name` and fails to load until the 0.23.0 app is deployed a few minutes later.

## [0.22.0] - 2026-11-12

The atelier is comfortable on a phone: a bottom bar to move around, views that fit the screen, reviews made for the thumb, images to zoom with two fingers, and an app to install on the home screen.

### Added

- On a phone a bottom bar with "Atelier", "Słowniczek", "Dodaj", "Powtórki" and "Menu" replaces the side menu. "Dodaj" opens a sheet with Dzieło, Pojęcie, Wizyta and Wydarzenie, the tile of the current module highlighted, and "Menu" opens the rest of the app in a sheet.
- The app installs on the home screen of a phone as "Atelier", opens at the wall without the address bar, and the colour of the system bar follows the theme chosen in Ustawienia.
- The full-screen image of an artwork, a review card or an exhibition zooms with two fingers, pans with one, and a double tap zooms in or back out; a swipe moves to the next image only while it is not zoomed. In an exhibition being read, a tap on an artwork's image opens it full screen.
- "Układ ściany na telefonie" in "Widok" shows the wall in one or two columns.
- The list of exhibitions has a search by title.
- The guessed year of a review moves by one with "Rok wcześniej" and "Rok później", faster while held, also on a computer.

### Changed

- Top bar on a phone: the actions are quiet icons, a gold square marks filters in use, and the rarer actions (Porównaj, Usuń) of the artwork, entry, exhibition, value, visit and event views moved to "Więcej działań".
- Views on a phone drop their leads and counts (the wall keeps its count), the tabs of Kartoteka and Ustawienia are unboxed and scroll, the glossary list is tighter, and the names of the card index share the size of the periods.
- The wall and exhibitions on a phone: an image is never taller than the screen, and a very tall one stands whole in a thin passe-partout over its blurred copy.
- Reviews on a phone:
  - Quiz answers stand in a 2×2 grid without the key numbers, so all four fit above "Następne".
  - "Gdzie jest…?" and the order question put the question above the images.
  - The order is set by tapping the artworks from the oldest ("Zaznacz dzieła po kolei, od najstarszego do najnowszego. Ponowne kliknięcie wycofa zaznaczenie."), and the tiles fill the room left by an image with its blurred copy.
  - The image shrinks to a strip while a title is typed.
  - A gap in a note is one card with "Pokaż dzieło" to turn it to the artwork.
  - "Odkryj kartę", the ratings and "Następne" stay at the bottom of the screen.
- The artwork form starts with the title on a phone, and a focused field moves above the keyboard in every form.
- Kalendarium on a phone: more room for the axis, which fits the screen whole, and a scale bar in one line with the levels next to the chosen one.
- Ustawienia save every change at once, without a save bar.
- The source of an image moved from a line under it into a © icon in its corner.
- Cards of glossary terms and pins open only once their content is ready, and stay above the bottom bar so their links can be tapped.
- Internal: library components for the bottom bar, sheets, the "Więcej działań" menu, capped pictures and stage backdrops, a web manifest, and a code review of the version with its fixes.

### Fixed

- On a phone the bottom bar no longer jumps or leaves a black strip while the page scrolls, the image of an artwork no longer grows while scrolling, the new-version notice and toasts stand above the bar, tooltips no longer stay after a tap, and the letter index of Słowniczek jumps when the finger is lifted.
- Switching the wall between one and two columns, or searching it, no longer makes the columns overlap and the page scroll sideways.
- A setting turned back while its first save was still running is saved again instead of being lost.
- On an iPhone the save bar of a form clears the home indicator.

## [0.21.4] - 2026-11-11

The backup made before a release migrates the production database no longer depends on the Ubuntu package servers.

### Fixed

- The backup before migrating production installed `age` from the Ubuntu package servers and failed when they could not be reached, which stopped the 0.21.3 release before its migrations step; it now downloads a pinned `age` release from GitHub and checks its SHA-256. The weekly off-site backup uses the same script.

## [0.21.3] - 2026-11-11

Ustawienia, Słowniczek and Powtórki get the polish found after 0.21.2, and suggestion lists stay clear of the save bar.

### Changed

- A tab of "Ustawienia" is as tall as its content: its card ends under it, and the save bar stays at the bottom of the screen below the card.
- On a computer the letter index of Słowniczek stands still in the middle of the screen; on a phone it still starts at the list.
- In the light theme the stage of Powtórki, where artworks and definitions show, is light, and the definition of a glossary question stands on a quiet grey card in both themes.
- Internal: a hook that refuses risky commands, `pnpm verify`, `pnpm wait-ci`, `pnpm db:try`, a worktree per session, an ADR index with areas, the working rules moved into the docs, stabler form and exhibition editor specs, and a code review of the version with its fixes.

### Fixed

- The icons of the menu flickered while the menu expanded or collapsed; they now stay still.
- The suggestions of "Notatki" after "@" and "#", and the lists of authors, places and other values, went under the save bar and made the page longer; they now open upwards when there is no room below, or lie over their field above the bar.
- In Kalendarium on a phone the year labels of prehistory ("40000 p.n.e.") ran past the axis and the top one was cut; they now wrap inside the axis.

## [0.21.2] - 2026-11-10

Every view of the atelier speaks one visual language: the same header, tabs, toolbars, sections, forms and side panels, and Kalendarium shows an event in a popover next to it.

### Added

- In Kalendarium on a computer, a click on an event opens it in a popover next to it, with its description, its source, "Pokaż cały okres na osi", "Dzieła z tego czasu" and the "Edytuj" and "Usuń" icons; the phone keeps the card under the axis.
- "Zakresy dat dzieł" in the timeline filters hides the lines of the year ranges of artworks, leaving their dots.

### Changed

- Headers:
  - The name of every view except the Atelier wall stands in the top bar. Each view starts with its lead and a line, with its count beside the lead.
  - On a phone the add button of a view is a "+" alone.
  - "Statystyki" and "Ustawienia" have an arrow back to Atelier.
  - Archiwum and Powtórki have new leads, and "Jak działają powtórki?" is gone.
- Every set of tabs has the boxed look of Kartoteka. The controls of a toolbar share one text size. The Atelier wall has "+ Dodaj dzieło" and a search as wide as the wall.
- Sections and details:
  - The sections of detail pages fold like the rooms of "Ekspozycja".
  - Notes and mentions fold with an icon.
  - "Fragmenty" in Słowniczek is now "Detale", with a count.
  - Section counts share one filled style.
  - Small labels above titles are small capitals.
  - Details separated by "·" are spaced evenly, and the years and types under the title of a detail page read as text. A place's page shows the icon of its type.
- "Okresy i style" in Kartoteka folds eras and periods, all eras open and periods closed at first, and remembers what the learner opened.
- Kalendarium:
  - The eras on the strip are of equal width, and the axis labels thin out instead of overlapping.
  - An event's name moves before it rather than being cut at the edge of an era.
  - The lines of an artwork's date range are thin.
  - "Filtry" stands beside the lead.
  - "Dzieła w linii czytania" is gone.
- Filter panels:
  - The side panels have a larger header and a "Zwiń" icon.
  - The filter panels lose their count.
  - "Wyczyść filtry" is a plain link.
  - "Pokaż mniej" scrolls back to its group.
  - Long names end with an ellipsis.
- Forms and actions:
  - The save bar of a form spans its column and stays at the bottom, also in Ustawienia.
  - The back link of an event or visit form leads to the record.
  - The sort name of an author sits under the name.
  - The summary of a value grows to eight lines at most.
  - Red marks only actions that lose data.
  - Image actions are text buttons with icons.
  - The main image of an artwork is marked with a star, and "Ustaw jako główne" carries the same star.
- Hover cards of pins and notes open after the same short delay as tooltips.
- The comparison picker blends into the comparison, and the loupe and palette show once both halves hold an artwork.
- Ustawienia:
  - Konto sets "Regulamin i Polityka prywatności" apart.
  - In "Powtórki" the last matching quiz kind cannot be switched off.
- Internal: new library components (`PageHeader`, `PanelHeader`, `AddButton`, `MetaLine`) and variants, fuller screenshot stubs, a stabler exhibition editor spec, and a code review of the version with its fixes.

### Fixed

- "W pamięci" in "Statystyki" said "wróci w powtórkach za 0 dni" for a card due today or earlier; it now says "dziś".
- A visit with only its month known showed the month in place of the day on its ticket; the day now reads "—" with the month under it, as on other tickets.
- Hidden tooltips widened Ustawienia on a phone; they no longer take space.
- In "Powiązania" the years under the time span overlapped the next group.
- The menu items moved down when the menu opened; they now stay in place.
- The country of a place in Kartoteka sat lower than its name; it now lines up.
- A detail page that failed to load had no heading; it now names the page.
- A pin error stayed after switching to another image; it now clears.

## [0.21.1] - 2026-11-09

"Statystyki" count the exhibitions and set their sections apart, the menu fits a low screen, and the comparison, the display case and the exhibitions of an artwork read more clearly.

### Added

- "Stan zbiorów" in "Statystyki" counts the exhibitions outside Archiwum ("3 wystawy").

### Changed

- The sections of "Statystyki" open like the rooms of "Ekspozycja": a line above each, a large italic title and more space between them.
- The four bottom items of the menu on a computer, "Archiwum", "Zgłoś uwagę", the theme and "Wyloguj się", are smaller.
- The exhibitions of an artwork on its page show only their titles.
- The artworks to choose from in "Porównaj" stand in columns of different heights, without gaps.
- The list of engravings under "Ryciny" in "Ekspozycja" is wider, in two columns on a computer, and scrolls when it is taller than the screen; the case ends with one line.

### Fixed

- On a low screen the menu cut off its bottom items; it now scrolls.
- The shared loupe of "Porównaj" magnified the two images differently; both lenses now show the same level, and an image too small for the loupe says "Rozdzielczość tego obrazu jest zbyt mała, żeby można było skorzystać z lupy."

### Migrations run on production

1 migration runs on production with this release and changes no existing data: `20261109120000_exhibitions_in_collection_statistics` replaces `collection_statistics` with the same signature, adding the number of exhibitions outside Archiwum to its result, so the 0.21.0 app keeps working.

## [0.21.0] - 2026-11-09

The learner tells stories with the artworks of the atelier in "Wystawy", sees the colours of an artwork and compares two artworks side by side, and "Ekspozycja" groups its exhibits into rooms with ten new ones.

### Added

- "Wystawy" in the menu: an exhibition is one flowing document of blocks, "Tekst" with its own headings, "Nagłówek", "Cytat", "Dzieło" with its caption, "Paleta", "Szczegół" made from a pin, "Odstęp" with or without a line and "Hasło" from Słowniczek, up to three side by side. It is edited with a toolbox at the right edge of the page, saved as the learner writes, and goes to Archiwum like an artwork. An artwork in an exhibition turns over to its note.
- On a phone exhibitions are read, and their texts and the order of their blocks edited; new exhibitions are started on a computer.
- The artwork page lists the exhibitions that show the artwork.
- "Paleta barw" on an artwork's image shows its main colours, also for images linked from other sites.
- "Porównaj" shows two artworks side by side with a shared loupe and "Zamień strony".
- "Ekspozycja" groups its exhibits into seven rooms, from "Sala główna" to "Krypta". Each room folds and shows a square per exhibit in the colour of its metal, and "Pokaż ukończone" and "Pokaż nieodblokowane" hide what is finished or not started.
- Ten exhibits: "Księga Vasariego" for authors with at least 10 artworks, "Ogród Clifforta" for described values in Kartoteka, "Kryształowy Pałac" for exhibitions with at least 5 artworks and "Akademia Boncompagniego" for the artwork types of the collection, and the hidden "Fontanna di Trevi", "Siedmiomilowe buty", "Alfabet Mistrza E.S.", "Nocny lichtarz", "Soczewka znawcy" and "Kaplica Lenoira".

### Changed

- A visit in Kronika spans the whole width of the page.
- Internal: the exhibit catalogue with its rooms in the database, an image proxy for reading the colours of linked images, combined full-page screenshots, a skill for designing exhibits, and a code review of the version with its fixes.

### Migrations run on production

17 migrations run on production with this release and change no existing data. `20261106220000_image_palette` adds a nullable `palette` to artwork images, with a trigger that forgets it when the image changes. `20261107100000_exhibitions` adds `exhibitions` and `exhibition_artworks` with row level security, `save_exhibition` and the document validator, and replaces `import_atelier` with the same signature to bring exhibitions along; `20261107130000_exhibition_rows_and_close_ups` to `20261108110000_exhibition_text_headings` (seven migrations) replace the validator and its lists of blocks. `20261107110000_candle_moths_exhibit` and `20261107120000_amateur_magnifier_exhibit` add the nullable `night_light_at` and `long_look_at` to profiles with `record_night_light` and `record_long_look`. `20261108130000_exhibit_catalogue` adds `exhibit_rooms` and `exhibits`, a foreign key from `exhibit_tiers` to the catalogue, replaces `import_atelier` with the same signature, and recreates `unlock_exhibits` with the same argument, returning the room and whether an exhibit is hidden besides its old columns. `20261107090000_five_exhibits_of_0_21`, `20261108120000_crystal_palace_exhibit`, `20261108140000_lenoir_chapel_exhibit` and `20261109100000_boncompagni_academy_exhibit` add exhibits and replace `exhibit_values`. `20261109110000_fix_the_review_of_0_21` tightens the validator, skips rewriting the artworks of an exhibition when they stay the same, recreates `record_night_light` with the learner's time zone and replaces `exhibit_values`. The 0.20 app calls none of the new functions and reads the old columns of `unlock_exhibits`, so it keeps working.

## [0.20.0] - 2026-11-06

Kartoteka becomes a card file with a page for every value, own field and event, the learner can move the bounds between eras, and "Ekspozycja" gets an exhibit for each era.

### Added

- A value page shows "Powiązania": the years of its artworks on a time span with the era bounds, an author's life or an event's years, the values most often used with it, its artwork types, the review progress of its artworks and the Kalendarium events of the same time.
- Every own field and every value of a list field has its own page and edit form, and "Zmień kolejność" reorders the own fields with up and down arrows.
- An own field applies to all artwork types or only to chosen ones ("Tylko dla wybranych typów dzieł"), and narrowing it asks first how many artworks lose their values.
- A Kalendarium event has its own page with the artworks of its time, opened from Kartoteka and from its card in Kalendarium.
- The learner can move the bounds between eras in the era form, with "Przywróć domyślne", and saving says how many artworks fall outside their era; all views and the review use the learner's bounds.
- A term's page shows "Fragmenty": the loupe views pinned with the term as round lenses, each opening its artwork at that pin.
- On a phone the own image dialog offers "Zrób zdjęcie" first and takes the photo with the rear camera.
- Six exhibits in "Ekspozycja", one per era, from "Schronisko w La Madeleine" to "Pocisk z Columbiady", each counting the artworks of its era, and the hidden "Pinakoteka motyli" for an image with every pin it can hold.

### Changed

- The tabs of Kartoteka are card-file dividers over a framed list, with the number of artworks on the right, the kind icon of places and events, the country of every place, and the era years in a badge after the era name.
- The glossary list sorts "Alfabetycznie" or "Ostatnio dodane", and on desktop the letter of a group stays in view while its terms scroll.
- Internal: a stored crop of every loupe pin, made once per image, fewer requests on the value pages, and a code review of the version with its fixes.

### Fixed

- After a failed save, the fields of the artwork form are checked again as the learner edits them.
- A failed delete of an own field says why in its dialog.

### Migrations run on production

9 migrations run on production with this release and change no existing data. `20261105180000_card_index_place_type` replaces `card_index` with the same signature, adding the place type. `20261105190000_own_field_types` adds `type_codes` to own fields (empty, meaning all types), the triggers that drop or skip values outside a field's types and `artwork_field_type_impact`, and `20261106141000_field_type_trigger_joins` rewrites two of those triggers to join through keys. `20261105200000_pin_crops` adds `crop_path` to pins with a trigger that forgets a crop when its view moves, and replaces `unused_images` to keep the crops in use; `20261106130000_pin_crop_owner_folder` keeps a crop in its owner's folder. `20261105213000_learner_era_bounds` adds `era_bounds` to profiles (empty means the defaults) and replaces `review_session` with the same signature. `20261106100000_era_exhibits` and `20261106120000_pinacotheca_exhibit` replace the exhibit functions with the same signatures, adding seven exhibits, and `20261106140000_mastered_artworks` adds `mastered_artworks`. The new columns are nullable or have defaults and every replaced function keeps its signature, so the 0.19.1 app keeps working.

## [0.19.1] - 2026-11-05

Review rounds start and flashcards turn over quickly again with a large glossary, and the year and order questions, the round summary and "Ekspozycja" read more clearly.

### Changed

- While a round is being prepared, the button that started it reads "Przygotowywanie rundy…" and cannot be clicked again, on the review start and in the summary.
- The year answer shows the real year or years under the axis, opposite the guess, with clearer bands of "Prawie" and "Wiem" in the dark theme, and the result reads only the verdict ("Blisko.") and how far the guess was.
- The four artworks of the order question hang from the "Najstarsze – Najnowsze" line, and the keyboard hint is left to screen readers.
- The name of a new exhibit in the round summary leads to "Ekspozycja".
- The "Nowe" badge of an exhibit sits in the top right corner of its engraving.

### Fixed

- Starting a round with "Luka w Twoich notatkach" on took several seconds with a large glossary; finding the note now takes a fraction of that.
- "Odkryj kartę" took seconds with a large glossary; the terms of the note are marked many times faster.
- A curiosity opened from an exhibit in the last row no longer stretches the page: it opens above its lamp when there is no room below.

### Migrations run on production

1 migration runs on production with this release and changes no existing data: `20261105170000_note_gap_one_pattern` replaces `note_gap_artwork` with the same signature and result, matching each note once against all glossary phrases, so the 0.19.0 app keeps working.

## [0.19.0] - 2026-11-05

The review asks about the whole atelier, not only the artworks of the day: when an artwork was made, in what order, which term is missing from the learner's own note and what an artwork is called, typed from memory.

### Added

- "Kiedy powstało to dzieło?": the learner guesses the year of an artwork on a slider along its era and sees the true years and the guess on the era's axis; the year of each artwork has its own review schedule.
- "W jakiej kolejności powstały te dzieła?": the learner drags four artworks into order from the oldest to the newest.
- Two to four year and order questions are added to a session on top of its artworks, switched on under "Rok powstania i kolejność dzieł" in the review settings (off by default).
- "Jakiego pojęcia brakuje w Twojej notatce?": once a session, the passage of the learner's own note with a glossary term hidden and four terms to choose from, switched on under "Luka w Twoich notatkach" (off by default).
- "Jak nazywa się to dzieło?": every third settled artwork is named by typing the start of its title and picking it from suggestions with their authors, as the quiz kind "Wpisywanie tytułu dzieła z pamięci" (on by default for new accounts only).
- Two exhibits in "Ekspozycja": "Strzała putta" for exact hits in the year question, and the hidden "Paszcza prawdy" for the first idea sent through "Zgłoś uwagę".

### Changed

- The review start shows the streak as a large number of days in a row with the last seven days, and the round summary leads with the result ("19 dzieł powtórzonych w 12 minut"), the right answers of the extra questions and how many artworks wait tomorrow, with new exhibits and ranks beside them.
- The settings share one section pattern: "Powtórki" is split into "Sesja", "Quizy" and "Pytania dodatkowe", the glossary questions are switched on there instead of at the review start, and "Pokazuj stopień i Ekspozycję" moves to "Profil".
- Every exhibit is named and described after what its engraving shows, its counter reads like "191 z 250 dzieł w atelier", and every curiosity says what its subject is before the fact.
- The image column of the artwork form stays in view while the form scrolls.
- Internal: a check that a new migration is newer than the newest on the base branch, the list padding reset in the library's base styles, and a code review of the version with its fixes.

### Fixed

- Leaving a running review session through the menu asks first ("Przerwać teraz?"), as the stop button does.

### Migrations run on production

11 migrations run on production with this release. `20261104090000_date_review_facet` lets review cards and answers have the facet `date`, adds `record_right_answer` and the `answers` points, and replaces `record_review`, `review_counts`, `review_streak` and the career functions with the same signatures. `20261104100000_review_time_questions` replaces `review_session` with a version that takes an optional `time_questions`, so the 0.18 app's call without it still works. `20261104110000_bullseye_exhibit` adds the guessed year to review answers and the "Strzała putta" exhibit. `20261104150000_review_time_questions_preference`, `20261105120000_note_gap_question` and `20261105140000_review_glossary_on` add the review switches to profiles (the glossary one on by default), and the second adds `note_gap_artwork`. `20261105090000_typed_title_quiz` allows the typed title answer and makes it a default quiz kind, and `20261105110000_typed_title_for_new_accounts` takes it back out of existing profiles, so they end as they were. `20261105130000_exhibit_tier_counts` adds the number of tiers to unlocked tiers and fills it for existing rows. `20261105150000_mouth_of_truth_exhibit` adds the "Paszcza prawdy" exhibit, and `20261105160000_simplify_review_draws` replaces `review_session` and `note_gap_artwork` with the same signatures.

## [0.18.0] - 2026-11-03

The atelier gets a statistics view of the whole collection, opened from the artwork count on the wall, and the review can be narrowed to the artworks seen in person.

### Added

- "Statystyki", opened from the artwork count over the wall ("292 dzieła" with a chart icon): "Stan zbiorów" with the numbers of artworks, authors, places, artworks seen in person, glossary terms, events and visits; "Kompozycja", the artworks grouped by era, type, period, style, material, author, place or an own list field, as bars or, with "Dodatkowy wymiar grupowania", as a table; "Na pierwszym planie", the top authors, places, styles and materials; "Białe plamy", the artworks without an image, a year, an era, a period or a type; "Osobliwości", such as the oldest artwork, the one built longest and the most versatile author; "W pamięci", the review groups, the share of correct quiz answers and the artworks reviewed and forgotten most often; and "Nabytki", the artworks added per day, week or month. Every count opens the wall with the matching filter, and each section says when it will appear in a small atelier.
- "Widziane na żywo" in "Co powtarzamy?" narrows a review round to the artworks of the visits in Kronika, from 20 of them.
- Saving an artwork whose year does not fall within its era asks first ("Rok nie pasuje do epoki"); on edit only after the era or a year changed.

### Changed

- The review start's panel and the statistics share the groups "Utrwalone", "W trakcie nauki" and "Nowe" and the rows of artworks with thumbnails.
- Internal: a database function for the statistics, the era boundaries in one place, the session start hook of cloud sessions links the installed Chromium, `pnpm screenshot` covers the statistics, and a code review of the version with its fixes.

### Migrations run on production

3 migrations run on production with this release and change no existing data. `20261103180000_collection_statistics` adds the function `collection_statistics`, and `20261103200000_collection_statistics_spans` replaces it with the same signature (lifespans without a year zero, the additions grouped once). `20261103190000_review_seen_in_person_scope` replaces `review_session` with the same signature and accepts the new scope `seen`; the 0.17 app's calls keep working.

## [0.17.0] - 2026-11-03

The data model refactor is finished: the views ask the database for fewer and lighter requests, and nothing reloads on a token refresh.

### Changed

- Opening an artwork reads in advance only the record of the next artwork of the wall, not its whole page, so an opening costs 14 requests instead of 18 and flipping forward still shows the next record at once.
- The card index loads with one database call, the settings ask once whether the atelier is empty, and a review session builds its facts in one query (about 1.2 s down to under 0.15 s on a large collection).
- Pages no longer reload when the session token refreshes, own images on the wall and in the settings are signed in one batch, the own fields, era summaries and museums stay in memory between views, and Commons thumbnails are remembered on the device for a week.
- The artworks of a glossary term or a visit are filtered in the database, the labels of note links load as soon as the note does, and a search for a link stops when the learner types on.
- Saving the details of an era, a period, a style or a material no longer reloads the wall and the card index.
- Internal: the foreign keys used by deletes have indexes, the rule that a view takes its narrowing parameter to the database is in the conventions, the scale seed runs in under 30 s, and a code review of the version with its fixes.

### Fixed

- A note with more than 200 links keeps its first 200 rather than an arbitrary set.
- Merging two values also rewrites a link to the merged value written in upper case.

### Migrations run on production

6 migrations run on production with this release. `20261103120000_card_index_function` and `20261103130000_atelier_empty_function` add the functions `card_index` and `atelier_empty`. `20261103140000_review_session_facts` replaces `review_session` with the same signature. `20261103150000_index_foreign_keys_drop_portrait_source` adds foreign key indexes, replaces `save_value_details` with the same signature and drops the unused column `author_details.own_image_source_url` (empty on production). `20261103160000_drop_notes_mentions` drops `notes_mentions`, which the app has not called since 0.16. `20261103170000_order_note_links_and_merge_any_case` replaces `private.note_link_targets` and `merge_category_values` with the same signatures. Nothing the 0.16 app calls is dropped or changed in signature.

## [0.16.0] - 2026-11-03

The app asks the database for less: views load only the rows they show, links in notes are stored as rows, and the display case gets its final name.

### Changed

- The display case is called "Ekspozycja", with a trophy icon, and every exhibit is named as an object or a place, for example "Pracownia Świętego Hieronima" and "Mona Lisa". The badge, the band of numerals, the new lamp and the bars are polished.
- In "Kartoteka" the add buttons sit in one row with search and sort.
- A value page, a glossary entry and a visit load only the artworks they show, and the career standing, the own profile and the glossary marks are each read in one call. Saving forgets only the cached data the save changed.
- Links in notes are stored as rows in the database. Mentions on value and glossary pages and the labels of links are read from them, and the suggestions after "@" and "#" are searched in the database, so the artwork form opens with fewer requests and less data (an artwork's edit form: 16 requests and 9 kB instead of 20 and 38 kB).
- Internal: a data model built from the access patterns, a log of a view's Supabase requests in `pnpm screenshot`, a code review of the version with its fixes, and steadier browser tests under load.

### Fixed

- Merging two values also rewrites the links in era notes.
- A glossary save or delete refreshes the views that show it.
- "Kartoteka" reads past 1000 rows.
- Enter or Tab while suggestions are still loading picks nothing instead of the previous suggestion, a failed search shows the eras instead of an error, and a glossary definition that loads is announced to screen readers.

### Migrations run on production

8 migrations run on production with this release. `20261101080000_merge_rewrites_era_notes` replaces `merge_category_values` with the same signature. `20261101090000_career_standing`, `20261102090000_term_mentions`, `20261102120000_note_link_reads` and `20261103090000_note_link_suggestions` add the functions `career_standing`, `term_mentions`, `note_link_mentions`, `note_link_labels` and `note_link_suggestions`. `20261102100000_glossary_has_definition` adds the generated column `glossary_entries.has_definition`. `20261102110000_note_links` creates `note_links` with its triggers and fills it from every account's notes. `20261103100000_note_link_fixes` makes the triggers run on every update, drops a duplicate index and rebuilds the links in one statement. Nothing the previous app calls is dropped or changed.

## [0.15.0] - 2026-10-30

Learning in the atelier becomes a museum career: points and ranks for the work done, and a display case of exhibits with a curiosity at every tier.

### Added

- Points for the plan of the day, with a bonus for the streak, and for every artwork, definition, event and visit added and every artwork settled in memory. They lead through twelve ranks, from "Zwiedzający" or "Zwiedzająca" to "Dyrektor muzeum" or "Dyrektorka muzeum", in the form chosen under "Forma stopni" in the profile.
- The menu shows the learner's name with the rank under it, and the avatar's ring fills on the way to the next rank. A new rank marks the avatar and a new tier marks "Gablota" with a gold mark that flashes once.
- "Gablota" after "Powtórki": the rank with a gold bar to the next one beside the lead, and thirteen exhibits as toned engravings in frames whose metal follows the tier, from bronze to platinum, with the tier in Roman numerals on the engraving. Three exhibits are hidden behind a riddle until they are found. The lamps of the tiers open the date each was reached and a curiosity with its source; a quiet button in the corner tells the story of the object.
- The summary of a review round says how many points the day's plan gave, which tiers lit up today and the new rank.
- "Pokazuj stopień i Gablotę" in the review settings hides the rank and the display case, while points and exhibits keep counting. The privacy policy mentions the points, ranks and achievements.

### Changed

- A day with nothing to review no longer breaks the review streak.
- The artwork form loads its suggestions when a field first needs them, so it opens with 4 requests instead of 16, and moving between views no longer reloads the career.
- Tooltips and panels opened on hover appear after the same short delay and fade in.
- Internal: a code review of the version with its fixes, row limits for the new tables, and tests for the points, exhibits and streak.

### Fixed

- An answer given just after midnight with the device's clock ahead of the server is saved instead of failing.
- Search finds titles and names that contain unusual spaces.

### Migrations run on production

9 migrations run on production with this release. `20261029120000_keep_the_streak_on_days_without_a_plan` adds `review_log.due_before` and replaces `record_review` and `review_streak` with the same signatures. `20261029140000_points_ledger` creates `point_events`, `learner_points` and the triggers that record points, fills the ledger from every account's existing artworks, definitions, events, visits and settled cards, and replaces `record_review` with two more arguments (`day_start`, `time_zone`), so the previous app's three-argument call no longer exists and the release must ship together with the app. `20261029160000_tiered_exhibits` creates `exhibit_tiers`, `free_review_days`, `record_free_answers` and `unlock_exhibits` and unlocks every account's tiers from its data. `20261029180000_rank_form_and_career_switch` adds `profiles.rank_form`, `career_shown` and `rank_seen` with defaults. `20261029200000_search_key_unicode_spaces` replaces `search_key` and reindexes the title key. `20261029220000_mona_lisa_hidden_exhibit` makes the returned Mona Lisa a single-tier hidden exhibit and unlocks again. `20261030100000_fix_the_0_15_review_findings` and `20261030140000_compute_the_streak_once_a_day` replace `record_review` with the same signature and add row limits to the three new tables; `20261030120000_index_point_events_by_owner` adds an index.

## [0.14.0] - 2026-10-29

The card index can be searched, sorted and filled with new values, the glossary jumps to a letter, place pages list the visits, and the loupe and the timeline are easier to use.

### Added

- Every tab of "Kartoteka" has a search field, and a "Sortuj" select next to it: "Według nazwy", "Według liczby dzieł", "Według lat życia" for authors, "Według kraju" for places (with the country next to the name) and "Według daty" for events. The choice is kept on the device for each tab.
- Values can be added in "Kartoteka": "Dodaj materiał", "Dodaj autora", "Dodaj miejsce", "Dodaj okres" and "Dodaj styl" open the value's form with its details, and each own list has "Dodaj wartość". A value no artwork uses yet is suggested in the artwork form.
- A place page lists the visits to it from "Kronika" under "Z Twojej kroniki · 3 wizyty", each ticket with the number of artworks seen.
- "Słowniczek" has an index of letters at the right edge from twenty entries; a letter scrolls to its section.

### Changed

- The loupe is switched off also with a right click on the image or a click beside it, and its icon says so: "Wyłącz lupę: Esc, prawy przycisk albo kliknięcie obok".
- Event names longer than 200 px are cut with an ellipsis on the timeline and shown whole in a tooltip, so they no longer push other events into lower lanes.
- The view of the loupe stands in the middle of a pin's card.
- Moving between the wall, the timeline, the review, the chronicle and the value pages no longer loads the whole collection again, until something is saved, another tab saves, or the tab was hidden for more than ten minutes.
- Internal: the duplicate check and the value suggestions are answered by the database instead of reading the whole collection, end-to-end tests with Playwright against a local Supabase run on every pull request, and a code review of the version with its fixes.

### Migrations run on production

2 migrations run on production with this release and change no existing data: `20261028200000_values_and_duplicates_in_the_database` adds `search_key`, an index on the artworks' title key outside the trash, and the functions `duplicate_candidates` and `used_category_values`; `20261029100000_suggest_values_without_artworks` replaces `used_category_values` with the same signature so values no artwork uses yet are suggested. Nothing the previous app calls changes.

## [0.13.1] - 2026-10-28

The review asks who made an artwork and about glossary definitions, the start page shows a wall of paintings, and forms show plainly when they fill fields from Wikipedia, Wikidata or Wiktionary.

### Added

- The review asks "Kto jest autorem tego dzieła?" with four sets of authors to choose from, the wrong ones from the closest artworks. "Dopasowywanie autora do dzieła" is a new quiz kind in the settings, on by default for new accounts; existing accounts switch it on themselves.
- Sessions include extra questions from the glossary: "Jakie pojęcie opisuje ta definicja?" with the term hidden in its definition and four terms to choose from. They change no schedule; the settings ask "Ile pytań dodatkowych ze Słowniczka dołączać do sesji?" (1 to 3) and the review start has the switch "Dołącz definicje ze Słowniczka".

### Changed

- The start page shows a salon wall of framed public domain paintings behind the title, a card with an artwork for each module, and ends with "Chcesz zbudować własną kolekcję sztuki?" and "Załóż konto".
- The pages before signing in show each account action once: "Zaloguj się" on the start page, only the logo above the forms, both actions on the legal pages.
- While a form fills fields from Wikipedia, Wikidata or Wiktionary, those fields show faint lines and cannot be edited, "Wyszukiwanie w Wikipedii… Przerwij" says what is fetched, and saving waits until the search ends or is stopped. A search gives up after 20 seconds, an image from an address after 15. Text areas use the app's scrollbar.
- Internal: a code review of the version, its fixes and tests, and the generated database types kept out of the repository's Prettier run.

### Fixed

- "Co to jest?" questions come up again for pins that keep a view of the loupe.
- Quiz tiles show the title in up to two lines and the whole title with its authors in a tooltip, above the neighbouring tiles.
- The inflected forms typed while Wiktionary answers are no longer overwritten, and an image found for an earlier title no longer fills a new artwork.
- The author quiz never offers the same authors twice in another order.

### Migrations run on production

5 migrations run on production with this release: `20261028100000_author_review_quiz` allows the `quiz_author` answer mode and quiz kind, adds it to the default and to every profile's quiz kinds, and recreates `review_session` with the author quiz; `20261028120000_review_glossary_questions` adds `profiles.review_glossary_questions` (default 1); `20261028140000_view_pins_in_review` and `20261028160000_author_quiz_unique_sets` recreate `review_session` asking about pins with a loupe view and deduplicating author sets; `20261028180000_author_quiz_for_new_accounts` removes `quiz_author` again from the existing profiles, so learners keep the kinds they had. `review_session` keeps its arguments and result shape, so the previous app keeps working.

## [0.13.0] - 2026-10-27

The app is ready to open to other learners: it has a public start page, terms and a privacy policy, protected sign-up, account deletion and limits per account, and the owner is told about errors, downtime and new feedback.

### Added

- A public start page, "Atelier do nauki historii sztuki", describes the app and its modules before signing in, with share tags for links; the pages before signing in share a sticky header with "Zaloguj się" and "Załóż konto".
- "Regulamin" and "Polityka prywatności" are published as pages linked from the sign-up and the footer; sign-up asks to accept them, the acceptance is stored with its version, and after a change of the texts a dialog asks to accept the new version or go to the settings.
- The sign-up, sign-in and password reset forms are protected by Cloudflare Turnstile, which shows a challenge only when it is unsure.
- "Usuń konto…" in the Konto tab deletes the account and the whole atelier after the password is entered, pointing to the Dane tab for a copy first.
- One account holds at most 200 MB of own photos and fixed numbers of artworks, values, glossary entries, events, visits, own fields and their links, and a limited number of review answers and feedback entries a day; past a limit the save says how much fits and what to do. The Dane tab shows "Miejsce na zdjęcia: Twoje zdjęcia zajmują X MB z 200 MB.", and an import that does not fit loads nothing and names what is too much.
- An empty atelier welcomes the learner with "Twoje atelier jest jeszcze puste" and three steps: "Dodaj dzieło", "Opisuj i łącz" and "Powtarzaj".
- Announcements from the owner appear as a banner and can be closed on each device.
- After a new release the app says "Pojawiła się nowa wersja aplikacji. Odśwież stronę, żeby z niej skorzystać." and reloads on the next link instead of breaking.

### Changed

- Production is served at studyatelier.art and the account emails are sent through Scaleway.
- Own photos are kept on the device for a day, so the wall loads them once a day instead of every hour.
- Internal: browser errors go to Sentry and the uptime is watched by UptimeRobot, production is dumped before every migration and backed up weekly off-site, new feedback is mailed to the owner every hour, the image clean-up refuses mass deletes and removes the files of deleted accounts, the limits are checked one request at a time, a security audit tightened the database, and CI caches its Playwright browser.

### Fixed

- Signing out no longer asks for the preferences without a session.
- A failed Turnstile check is retried at once instead of keeping the sign-in waiting.

### Migrations run on production

6 migrations run on production with this release: `20261026100000_account_limits` adds `storage_usage`, the row limit triggers and a quota check to the storage policies, without changing data; `20261026120000_delete_account` adds the `delete_account` function; `20261026160000_legal_acceptance` adds `legal_version` and `legal_accepted_at` to `profiles` and records every existing account as having accepted the version of 2026-10-26, creating the missing profile rows; `20261027100000_feedback_digest` adds the empty `browser` and `notified_at` columns to `feedback`; `20261027120000_announcements` creates the `announcements` table, readable by signed-in learners; `20261027140000_serialised_limits` serialises the limit checks per account, limits the link tables with new `owner_id` indexes and adds `storage_has_room` and `deleted_account_images`. The previous code keeps working: it reads none of the new columns and every existing function keeps its arguments.

## [0.12.0] - 2026-10-25

The learner keeps a chronicle of museum visits and sees which artworks of the atelier they have seen in person, and every empty view now explains how to begin.

### Added

- "Kronika", a new item in the menu after "Kalendarium": a diary of visits to museums and other places, each with a place (from the place field and the starter museums), a date known to the day, the month or only the year, a note with links, and the artworks seen. The list groups the visits by year as tickets cut by a zigzag, with the first artwork seen as a faded backdrop; the newest year is open.
- "Dodaj wizytę" ticks every artwork of the chosen place in a grid of thumbnails; an unticked one stays dimmed, and a search adds artworks from other places. The visit view shows the ticket, the note and a wall "Widziane na żywo".
- The artwork view lists its visits in a collapsible section "Widziane na żywo · N wizyty", each a small ticket leading to the visit, and the wall filters by "Widziane na żywo".
- Places used only by visits are suggested in the place fields, a place with visits cannot be deleted, merging two places moves their visits, visits are carried by the export and import of the atelier, and a visit whose note links to a value or an artwork appears under "Wspominasz o tym w notatkach".

### Changed

- Every empty view (Atelier, Słowniczek, Kronika, Kalendarium, Archiwum, Powtórki before 20 artworks and the tabs of Kartoteka) shows one centred pattern with the module's icon, a title, a sentence and the first action; empty axes of eras and of the timeline are no longer drawn.
- The trash is called "Archiwum", status messages name the activity ("Wyszukiwanie…", "Zapisywanie…") instead of speaking in the first person, and the wording of the UI texts is revised throughout.
- Toasts appear after a short delay with a small rise, wait while the mouse is over them and leave within a second after it; tooltips show after 320 ms on hover, and popovers open and close with a short delay.
- The lead under a module's title takes at most half the width of the content on a desktop.
- The UI library has an `EmptyState` component, and the dictionary shares common actions and messages in `common`.

### Fixed

- The view of the loupe in a pin popover keeps its full size and is primed while its image loads, and a loupe image the browser already holds shows at once.
- The year badge of Kalendarium no longer covers toasts.
- The avatar buttons in the settings keep their icons still on hover, and removing the photo looks like a delete.
- A tap on a toast on a phone no longer shortens it.

### Migrations run on production

3 migrations run on production with this release and change no existing data: `20261025120000_visits` creates the `visits` and `visit_artworks` tables with row level security and the `save_visit` function; `20261025150000_visits_across_the_app` recreates `value_usage` with a visit count and replaces `delete_unused_value`, `merge_category_values`, `notes_mentions` and `import_atelier` so they know about visits, with the same arguments and the columns the previous code reads; `20261025180000_order_visit_mentions` lists the visits in `notes_mentions` newest first without changing its result columns.

## [0.11.0] - 2026-10-25

The code of the app is reorganised into feature modules with enforced limits, and the card index lists the timeline events.

### Added

- The "Wydarzenia" tab in Kartoteka lists the learner's timeline events ordered by year; an event opens in the existing event form, "Dodaj wydarzenie" adds one, and the form returns to Kartoteka with a confirmation.

### Changed

- `apps/web/src/lib` is organised in feature modules over `shared` and `catalogue` (ADR-0126), and the value page lives in a values module (ADR-0127). Only `*-data.ts` files call Supabase.
- `packages/ui` has a folder per component, and the oversized components (the notes editor, the primer, the artwork view, the forms, the wall filter, the quiz and the timeline) are split along what the learner sees.
- Forms share one save flow: a `FormState` and an `error` in the library `Form`.
- Lint and CI gate the size limits, module boundaries, UI texts taken from the dictionary, the tone of texts, component tests and coverage thresholds that only go up.

No migrations.

## [0.10.1] - 2026-10-24

Fixes of the settings view, of the overlay scrollbar and of returning to a list.

### Changed

- The "Profil" tab of the settings has the avatar in the left column and the fields in the right one from 768 px; on a phone they stay stacked.

### Fixed

- A panel with its own scroll, such as the notes in the artwork view, can no longer be scrolled past its content with a touchpad on a scaled screen.
- The settings tabs without a save bar ("Konto", "Dane" and "Źródła") keep the space below their content on smaller screens.
- Going back to the glossary list restores the place the learner left, also when the list is filtered or searched.
- Going back to a searched list in the card index restores the place the learner left.

No migrations.

## [0.10.0] - 2026-10-24

The learner gets a settings view with a profile, an account section, preferences and a copy of the whole atelier.

### Added

- "Ustawienia", opened from the avatar row at the top of the menu, which shows the avatar, the name and the email address. The tabs are "Profil", "Konto", "Powtórki", "Widok dzieła", "Dane" and "Źródła", and the chosen tab is kept in the address.
- A profile with a name and a photo as the avatar: the photo is cropped to a square and made 256 px in the browser, and without it the avatar is the first letter of the name. The profile is visible only to the learner.
- Password change in "Konto" with the current password and a new one of at least 8 characters, signing out the other devices by default.
- Email change in "Konto": a link goes to the old and to the new address, and the change takes effect after both are clicked. The Auth emails (sign-up confirmation, password reset, email change) are in Polish and are sent through the SMTP of a dedicated Gmail address (ADR-0125).
- Review preferences in "Powtórki": the number of artworks in a session, the number of new artworks a day, the form the review starts with, the kinds of quiz that are asked, and whether the free review is offered. The quiz form "Quizy" is offered only when a quiz can be asked.
- Artwork view preferences in "Widok dzieła": whether the pins are shown and the loupe is switched on when an artwork opens.
- Export in "Dane": the whole atelier as one ZIP file with `atelier.json` and the learner's own image files, including the trash, the review history, own fields, pins, the glossary and the timeline events.
- Import in "Dane": a ZIP made by the export is loaded into an empty atelier with the same record numbers, dates, notes and links; a failed import changes nothing.
- Switches in "Źródła" for the fetching that starts by itself: the image of a new artwork, the definition of a glossary term, its forms from Wiktionary, and the description and dates of an event.
- Removing an image that holds pins in the artwork form first asks "Usunąć obraz?" and says how many pins go.

### Changed

- The side menu keeps its state across navigation, and its account row keeps a stable height with the email address as a tooltip.
- The profile photo buttons use the icons `image-up` and `image-minus`.

### Fixed

- A linked `upload.wikimedia.org` image never offers its original on a HiDPI screen, in the stage, the full-screen viewer, the wall, the review cards or the quiz tiles.
- The own field order survives an import, and an export stops with a message instead of silently leaving out an own image it cannot download.
- "Anuluj" in a form opened directly leaves to the list instead of the app, and the event form no longer fails on a direct entry.
- Fixes from the code reviews of 0.8 and 0.9: pin and loupe findings and a hint for the 10-pin limit.

## [0.9.1] - 2026-10-23

A fix of the artwork view for a very large image and of the loupe of a huge Commons file.

### Fixed

- The artwork view no longer freezes on an image given as a link to a file on `upload.wikimedia.org`: the page shows a thumbnail of the nearest Commons width instead of decoding the whole original, and the loupe takes the 3840 px thumbnail.
- The loupe of a Commons file wider than 3840 px takes the 3840 px thumbnail instead of an original that the browser may not load, so it shows real detail up to that width.
- The loupe is not offered for an image over 40 MP from any other link; its tooltip says that the image is too large.

## [0.9.0] - 2026-10-23

The learner marks details on the image of an artwork with pins, looks at them closely through a loupe, and meets them again in the glossary and in the review.

### Added

- Pins on the image of an artwork. In the artwork form the learner taps the picture of a saved image to place a pin, drags it to move it and changes or deletes it; a pin is saved at once and has a glossary entry, a text of at most 300 characters, or both, with at most 10 pins on an image.
- In the artwork view an icon with the number of pins shows or hides them on the image. Pointing at a pin, focusing it or tapping it opens its card next to it with the entry's name and definition, "Otwórz w Słowniczku" and the learner's text.
- A pin stays on its image when the images are reordered or the picture is replaced, and goes with its image when the image is removed.
- "Na dziełach" on the page of a glossary entry lists the artworks whose pins carry the entry; each tile leads to the artwork.
- The review asks "Co to jest?": the image with a pin marked and four glossary terms, the distractors from the same category first. It is asked about artworks with a pin that has an entry, at most on every third question of a quiz session and never in flashcards.
- The loupe on a larger screen with a mouse: the magnifier icon "Lupa" in the corner of the stage turns the cursor over the image into a circle that enlarges what is under it. The mouse wheel changes the level up to the full resolution of the source, and Escape or "Lupa" switches it off. It is offered only for an image at least 1.5 times wider than shown on the page; for a smaller one the icon is dimmed and its tooltip says why.
- A click on the image while the loupe is on makes a pin that keeps the view of the loupe. Its card shows that view in a circle on any screen, and the artwork form can remove the view.

### Changed

- On a phone the first screen of an artwork has the same height for every artwork: a stage of a fixed height with the image fitted inside, then the number, the title and the authors with the date. The fields from "Typ" down start below the fold, and the arrows to the previous and next artwork stay at the same height.
- Internal: every image of an artwork, the main one included, is a row of one table with a stable id, so that a pin keeps its image whatever happens to the order; fixes from the code review of the version.

## [0.8.0] - 2026-10-22

The learner can define their own artwork fields, fill them in with every artwork, see them in the artwork view and filter the wall by them.

### Added

- Own fields in a new Kartoteka tab "Własne pola", at the right of the tabs: "Dodaj pole" asks for a name, an optional description and a kind, "Tekst", "Lista" (one or several values with suggestions) or "Zaznaczenie"; the kind cannot change afterwards. A name cannot repeat another own field or a built-in one ("Dzieło ma już wbudowane pole „Styl”."). Each field has a "…" menu to rename it, move it up or down, or delete it after a confirmation that names how many artworks lose it.
- The values of an own list are listed in the tab under "Wartości" with their number of artworks, closed at first; renaming a value to another one's name merges the two after a confirmation.
- The artwork form shows the own fields after "Miejsce", with their description as the hint, and the artwork view shows the filled ones: a list as tags, a text as text, a ticked field as "Tak".
- The "Filtry" panel of the wall offers the own fields after "Miejsce": the values of a list, a search inside a text field, and the ticked fields in one section "Zaznaczone"; the filter stays in the address.

### Changed

- The arrow in the top bar of a form names where it leads ("← Mona Lisa", "← Atelier", "← Słowniczek") instead of the form's title, which is no longer shown.
- Kalendarium has no line above the timeline any more ("1640 · w tym czasie: …"), so the timeline does not move while panning; a screen reader still hears the events at the reading line.
- Internal: tab and text button variants in the component library, `BackHeading` removed, and fixes from the code review of the version.

### Fixed

- After saving an edit, the back arrow returns to the page before the artwork, value or entry in one step instead of showing the same page again.
- A new glossary entry's arrow names Słowniczek, not the page before it.
- The "Widok" dialog of the wall fits the width of a phone instead of scrolling sideways.

### Migrations run on production

Two migrations run on production with this release and change no existing data: `artwork_fields` creates the `artwork_fields` and `artwork_field_entries` tables with their policies and grants, lets `categories` hold a learner's own list categories (an optional owner and field, a read policy for the shared ones and the learner's own, the position unique only among the shared ones), makes `category_values` follow a deleted category, and replaces `save_artwork` with a version that takes optional field entries and replaces only the categories it is given, so the calls of the previous version, which send all five categories, keep working; `artwork_field_position_default` gives the position of an own field a default.

## [0.7.1] - 2026-10-21

The way back now leads where the learner came from, scrollbars no longer move the page, and free reviews draw a new set of artworks every time.

### Added

- The arrow in the top bar of an artwork, a value or a glossary entry goes back to the place the learner came from and names it ("← Kalendarium", "← Leonardo da Vinci"), also after the browser's back and forward buttons; a page opened directly links to its list. The modules have no back arrow, and the menu moves between them.
- The wall, Słowniczek, Kartoteka and Kalendarium keep the learner's place, search and filters when the learner comes back to them.
- On a larger screen, thin overlay scrollbars in the app's colours replace the native ones, so they take no space and never shift the content; they widen under the pointer and while dragged.

### Changed

- Every free review round draws up to 20 of the artworks already reviewed at random, so no two rounds are the same; the caption reads "Dodatkowa runda losowo wybranych dzieł, które już powtarzasz.".
- The artworks at the reading line of Kalendarium stand in a row under the timeline, the nearest first, so the timeline no longer jumps while panning.
- The review quizzes call the artwork "dzieło" ("W jakim stylu powstało to dzieło?"), because the collection also holds buildings and sculptures.
- The wall's address names its filters in English (`era`, `style`, `favourites`, …); an old or unknown parameter is ignored instead of breaking the page.
- Every form has the width of the artwork form, the event form included; the top bar keeps the way back on the left and the actions on the right.
- Internal: shared top bar pieces and a not-found block in the component library, a Markdown check in CI, and fixes from the code review of the version.

### Fixed

- The review counter in the menu now updates after a review round and after a restore from the trash.
- Going back from a glossary entry returns to the place in the list instead of its top.
- A panel with an overlay scrollbar no longer scrolls past its content.

### Migrations run on production

One migration runs on production with this release and changes no existing data: `draw_free_review_rounds_at_random` replaces `review_session` with the same signature, drawing free rounds at random, so the calls of the previous version keep working.

## [0.7.0] - 2026-10-21

A new module, "Kalendarium", shows the learner's artworks and their own historical events at true scale on a timeline, one era at a time.

### Added

- "Kalendarium" in the menu after "Słowniczek": one era at a time on a timeline at true scale, chosen on an era strip with the eras' icons, with the name of the current era above the scale. The scale changes in steps ("Epoka", "Tysiąclecie", "Stulecie", "Pokolenie" and others) with buttons, the mouse wheel or a pinch, and the timeline pans by dragging or with the arrow keys. A reading line in the middle shows the exact year, and the line above names the events of that year ("1640 · w tym czasie: …"). Prehistory starts at 40000 BCE or at the oldest entry, and the contemporary era reaches the latest one.
- Every dated artwork is a dot at its end year, with a thin line from its start year for a span, spread across the timeline without overlapping and the same on every visit; hovering a dot, or tapping it on a phone, shows the artwork's tile.
- Historical events and periods of the learner's own, added with "Dodaj wydarzenie": a name, a year or a span written like a date of creation, and a short description. They stand in their own band above the artworks, and a chosen one opens a card with its length, the artworks of its time, "Pokaż cały okres na osi", "Edytuj" and "Usuń".
- When a new event is named, its dates and a short description are filled in from Polish Wikipedia and Wikidata, quietly and only where the form is still empty, with "Wybierz inny artykuł" and "Usuń źródło"; the event keeps the source.
- A "Filtry" panel on the timeline: up to five periods and styles of the era, each in its own coloured lane (on a phone they colour the dots), plus favourites, artwork type and author, and the switches "Wydarzenia" and "Dzieła w linii czytania".
- On a phone the timeline runs from top to bottom.

### Changed

- Years can go back to 3 000 000 BCE and forward to 2500, for artworks, events and the life years of authors; a year outside gets its own message instead of a general error.
- The filter panel of the wall first takes the free side margins and narrows the wall only when they run out.
- The component library has five lane colours and a highlight colour, and the wall and the timeline share the filter side panel.

### Migrations run on production

Two migrations run on production with this release and change no existing data: `timeline_events` creates the `timeline_events` table with its policy and column grants; `timeline_event_sources` adds four optional source columns to that table with their checks and grants, so rows without a source stay valid.

## [0.6.3] - 2026-10-20

An artwork can have up to five images, a new artwork gets its image from Wikidata on its own, and a large photo from a phone can be added as it is.

### Added

- Up to five images per artwork: a row of slots above the image in the form adds further images ("Dodaj kolejny obraz"), each found in Wikidata, uploaded or given as a link, and the star "Ustaw jako główne" makes one the main image. The artwork page shows thumbnails under the main image, and the full-screen viewer steps through all of them. The wall, the reviews and the filters keep using the main image.
- In the add form, once the title and an author are filled in, the main image is looked up in Wikidata and the candidate whose creator matches an author is filled in, with "Z Wikidata: …" under it; without an author only a single result is used. "Wybierz inny" opens every candidate.
- A file or pasted image over 5 MB is made smaller in the browser before it is uploaded (the longer side at most 3200 px, as a JPEG); files up to 50 MB are accepted, and the location stored in a phone photo is not uploaded.

### Changed

- The artwork's image is called "obraz" everywhere in the app, and the image search speaks in the first person ("Szukam w Wikidata…", "Nie znalazłem…"). The search button reads "Wybierz inny" once an image from Wikidata is set.
- Uploaded images that no artwork or author has used for a day are removed by a daily job, so files left behind by an interrupted save do not pile up.
- The texts of the component library are set once for the whole app, the file picker and field messages come from the library, and the add artwork tests run faster.

### Migrations run on production

Two migrations run on production with this release and change no existing data: `artwork_images` creates the `artwork_images` table with its policy and grants, and replaces `save_artwork` with a version that takes an optional list of further images, so the calls of the previous version keep working; `unused_images` creates the `unused_images` function, callable only with the secret key.

## [0.6.2] - 2026-10-20

The wall can be grouped by era, period and style without filtering anything out, reviews go on after the day is done, and the artwork image search answers again.

### Added

- Grouping of the wall: by era, by era and period, or by era, period and style, chosen in steps from a button in the top bar (in "Widok" on a phone). Every group has a heading with its count and its own wall, can be collapsed, and "Zwiń wszystkie" collapses them all; artworks without a value go to "Bez epoki", "Bez okresu" or "Bez stylu", and an artwork with several styles stands in each. Grouping works together with the filters, the search and the order, and is kept in the address.
- Free review rounds: when nothing waits today, "Powtórka swobodna" offers rounds of the artworks the learner knows least, without changing the review plan or the streak.
- The inflected forms of a term's synonyms come from Polish Wiktionary too, so a term is found in notes under any of its names in any case; a term has at most three synonyms.

### Changed

- The order "Według epok" is replaced by "Według daty powstania"; grouping by era with this order shows the wall as before, with headings.
- The review summary lays out each group as the artwork wall, the groups can be collapsed, and their counts stand in a box.
- "Filtry" and "Dodaj dzieło" in the top bar of the wall are icons with tooltips, and the top bar keeps the width of the wall.
- Tooltips no longer stay open after a click.
- The search field of the top bar uses the same font size as the other controls.

### Fixed

- The search for an artwork's image on Wikidata no longer hangs for a minute and ends with an error; a request to Wikimedia that gets no answer gives up after 30 seconds.

### Migrations run on production

One migration runs on production with this release and changes no data: `free_review_session` replaces the `review_session` function with a version that takes an optional `free_round`, so the calls of the previous version keep working.

## [0.6.1] - 2026-10-18

The glossary joins the rest of learning: a term card leads to its page, terms are marked in definitions and on review flashcards, and the inflected forms of a term come from Polish Wiktionary.

### Added

- Forms from Wiktionary: a new term fetches its inflected forms from Polish Wiktionary, also for two-word terms made of a noun and an adjective; an existing term offers "Pobierz z Wikisłownika", and "Pobierz ponownie" after a rename.
- Synonyms of a term, kept apart from its inflected forms and shown as "też: …" on the term's page.
- An optional sort name for a term ("Sortuj jako"), used to sort and group the glossary list, like the sort name of an author.
- "Otwórz w Słowniczku" in the card of a marked term, leading to the term's page; the card can be reached with the keyboard.
- Other terms are marked in the definition on a term's page, and terms are marked in the notes of a review flashcard after it is turned.

### Changed

- The glossary list shows the number of terms next to its title, puts the search field before the category filters and leaves more space between letters and terms.
- The inflected forms in the term form sit in a collapsible "Odmiana" frame with their count.
- Page data is loaded when a link is pressed instead of when the pointer rests on it, so moving across the wall no longer sends requests.
- "Wspomniane w" and "Pojawia się w notatkach" find the notes that mention a value or a term in one request instead of seven.

### Fixed

- The forms of "Ty" and "Twój" that address the learner start with a capital letter in the glossary and card index texts.

### Migrations run on production

Two migrations run on production with this release, both additive and neither changes existing data: `glossary_synonyms_and_sort_name` adds the `synonyms` (empty by default) and nullable `sort_name` columns to `glossary_entries` with their grants; `notes_mentions` creates the `notes_mentions` function.

## [0.6.0] - 2026-10-17

The glossary: a place for terms and people that are not values of any artwork field, with definitions filled from Polish Wikipedia and marked in notes.

### Added

- Glossary ("Słowniczek"): a menu module with entries in six categories (person, architecture, painting, sculpture, technique and material, general term), a dictionary-style list with letters, category filters and a search field from 20 entries, and a page for every entry.
- Definitions filled from Polish Wikipedia with the source and licence line kept, freely editable, with a dialog to pick another article and a confirmation before an edited text is replaced; extra forms of a term can be written by hand.
- Glossary terms in notes: the first occurrence of an entry in the notes of artworks and card index values is marked, with the definition in a popover, and the entry page lists the notes that mention it.
- A starter list of 725 art museums in the place field, with the country shown on the right.
- A "Zgłoś uwagę" menu item with a dialog for sending bug reports and ideas, stored in a table the owner reads.
- A streak on the review start: the number of days in a row with reviews, counted in the time zone of the device.

### Changed

- Fetched Wikipedia definitions are trimmed to the lead sentence, and a very short one gets a second sentence.
- Toggle tags centre their icon and text, and the glossary list has a hairline between letters from 768 px.
- Wall tiles under the period strip fade like the rest of the wall.

### Fixed

- Extra spacing at the top of the review options when only the form section is open.

### Migrations run on production

Four migrations run on production with this release, all additive and none changes existing data: `glossary` creates the `glossary_entries` table with its policy and grants; `museum_catalogue` creates and fills the `catalogue_museums` table, adds the nullable `catalogue_wikidata_id` column to `location_details` and replaces the `save_artwork` function; `feedback` creates the insert-only `feedback` table; `review_streak` creates the `review_streak` function.

## [0.5.0] - 2026-10-16

The learning module: the learner reviews the personal collection with flashcards and quizzes scheduled by a spaced repetition algorithm, in a session built from the "Powtórki" menu item.

### Added

- Reviews ("Powtórki"): a start page with a plan of the session, scopes (the whole collection, every era, and periods or styles with at least 20 artworks with an image) and forms (mixed, flashcards only, quizzes only); the menu item shows how many reviews are due, as a number or a small square in the collapsed rail.
- Flashcards with the image on a stage and the answer in a panel, rated in three steps, and a summary that offers another round.
- Quizzes: pick the image, pick the title or recognise the style, with distractors drawn from related artworks and the reason shown after an answer. New artworks of a session are drawn at random.
- Scheduling with FSRS: the next review of every artwork is stored in days; a quiz answer always updates the schedule.
- Icons for artwork types, shown like eras in the form, the artwork view and the filters; the museum place type has its own icon.
- Gallery as a type of place.
- Search fields in the card index lists of materials, authors and locations.
- The country of a place after its name in the artwork view.
- Wall tiles fade in and out while scrolling.

### Changed

- Own images get a 500 px copy for the wall and the quizzes; the copy is made at upload and, for older images, in the background on the first visit to the wall.
- Authors in the artwork view are separated by a comma and a space; category labels are centred on the first row of values.
- Era names in the filter panel use the extra small font.
- A period lands on the rail right after its first artwork.
- Periods, styles and materials in the filter panel show their first eight badges and a "Pokaż więcej" button, like authors and locations.

### Fixed

- Artworks answered only in quizzes no longer stay in FSRS learning, so the review counter clears.
- No style quiz is asked in a style scope, and a review start that fails to load can be retried.
- The header of the filter panel stays in view while the panel scrolls, so the panel can always be closed.
- Quiz icons are centred, the page scrolls to the top between questions and review images are larger on phones.

### Migration note

Six migrations run on production with this release, all additive or replacing functions without touching data: `review_cards` creates the `review_cards` and `review_log` tables with their policies and the `record_review` and `review_counts` functions; `gallery_place_type` widens the place type check constraint with `gallery`; `review_session`, `quiz_forgotten_artworks`, `no_style_quiz_in_a_style_scope` and `draw_new_artworks_at_random` create and then replace the `review_session` function. No existing data is changed.

## [0.4.1] - 2026-10-15

Hotfix for the wall: an image no longer loads forever after an artwork is marked as a favourite.

### Fixed

- Marking an artwork as a favourite from the wall no longer makes its image reload without end until the page is refreshed.
- The heart and the label of the favourites tag in the filter panel are aligned on one line with a gap between them.

## [0.4.0] - 2026-10-15

The card index becomes the learner's own knowledge: every era, period, style, material, author and location has a page of its own with a summary and notes, notes can link to values and artworks, and artworks can be marked as favourites.

### Added

- A page for every category value in the card index with a summary, notes and the wall of its artworks; each value is edited in a form page.
- Authors have a portrait (found through Wikidata or uploaded), years of life and a sort name; locations have a country and a type of place.
- The artwork view shows a card with the summary of a value from its badge.
- Links in notes: `@` links a value and `#` links an artwork, with a suggestion list and toolbar buttons; links keep the current name and fall back to plain text when the target is gone.
- A "Wspominasz o tym w notatkach" section on value pages and in the artwork view lists the notes that mention them.
- Favourite artworks: a heart on every tile and in the artwork view, and a "Favourites" filter.
- A light theme next to the dark one, switched from the side menu.
- Search fields for every value group in the filter panel.

### Changed

- Authors are ordered by their sort name (surname first).
- The image search lists only candidates that have an image.
- The left bar aligns with the page header and content in every view.
- The period rail is hidden when only one value remains.
- Merging two category values rewrites note links to the merged value so they point to the kept one.

### Fixed

- A value page shows fresh data after saving or deleting instead of stale content.

### Infrastructure

- Test coverage is measured in CI and shown in the job summary.
- Stylelint enforces that transitions and animations sit inside the reduced-motion media query.
- Restored the ADR numbering (two ADRs numbered 0047) and recorded what the value page sessions taught in the guidelines.

### Migration note

Four migrations run on production with this release, all additive: `value_details` creates the details tables, the value page function and their policies; `save_value_details` adds the functions that save them; `merge_rewrites_note_links` replaces `merge_category_values` so note links follow a merge; `artwork_favourite` adds `artworks.favourite` (default `false`). No existing data is changed.

## [0.3.1] - 2026-10-15

Polish after 0.3: the filter panel animates, a failed save is visible, and the artwork view and wall images behave on every screen.

### Added

- The filter panel on the wall opens and closes with a width animation, like the side menu and the information panel (off with reduced motion).

### Changed

- The field name in an active filter tag is muted and its value stronger, and the filter panel no longer jumps when a scrollbar appears.
- On phones a single image on the wall is at most as tall as the screen minus the top bar, so a whole artwork is always visible.

### Fixed

- A failed save shows its error: the message scrolls into view, integrity errors have their own text, and an expired session signs the learner out with a note on the sign-in page.
- The full-screen image preview keeps the proportions of tall images instead of stretching them.
- In the artwork view only the information panel scrolls when the description is long; the image stays fixed.

## [0.3.0] - 2026-10-15

The learner organises the collection by author and time: artworks can be sorted and searched by author, filtered from a side panel, and their creation date can be a year span.

### Added

- A year span for the date of creation (e.g., 1490–1510) in the artwork form and view.
- Sorting the wall by author and searching by authors.
- A filtering panel to narrow down the wall by era, period, style, author, material and location.
- Navigation between artworks: buttons to go to the previous and next work from the artwork view.
- A confirmation when restoring an artwork from the trash if its title and authors match an active one.

### Fixed

- A loading indicator is shown when switching artworks and the back button is ignored during transitions.
- The wall state is preserved correctly when navigating back (replaced deprecated `replaceState`).

### Performance

- Images on the wall are loaded only when they approach the viewport.
- The browser remembers wall image dimensions and caps their width to speed up layout and rendering.

### Infrastructure

- Database types are automatically generated from migrations.
- The local database is seeded with a test account and example artworks.
- Repository-wide enforcement of LF line endings.
- Security review and hardening of RLS policies, database grants and storage paths.
- Documentation: architecture decisions for browser-side filtering and value links, WSL setup guide, and updated migration notes.

### Migration note

The `year` column is renamed to `year_to`, and the new `year_from` field is empty.

## [0.2.0] - 2026-10-14

Eras, periods and styles become organised knowledge: every artwork sits in a chain of era, period and style, and the learner tidies all category values in one place.

### Added

- Era, period and style chain in the artwork form: the era is one of six fixed eras (prehistory to contemporary), the period and style are locked until their parent is chosen, and changing a parent clears what is below it.
- An era icon badge on wall tiles and on the period rail.
- The card index ("Kartoteka"), opened from the menu: a timeline of the six eras with their periods and styles, and tabs for materials, authors and places. One dialog renames a value, merges it into an existing one, moves a period between eras, links a style to periods and deletes a value that nothing uses.
- A confirmation when saving an artwork whose title and authors match an existing one.

### Changed

- An artwork has a single period (`era_code` is stored with it); the form always saves its era.

### Fixed

- The notes placeholder is hidden when a list is the only content.
- Focus stays off the remove button after picking a value with the pointer in single-value fields.
- The wall and the trash load every artwork, not only the first 1000, and skip needless work on resize.
- Unavailable own images show a clear state and expired image links are refreshed.
- The artwork form keeps unsaved changes and the leave guard works while saving.
- The Origin of the World is replaced in the start-page pool.

### Infrastructure

- Migrations for the era chain (`era_code`, one period per artwork) and the card index functions.
- CI runs the UI library and migration checks only when relevant files change.
- Cloud sessions prepare themselves and produce screenshots with `pnpm screenshot`.
- Documentation: bugfix branches, checking the owner's data before data changes.
- Collection modules share one mapping of artwork values.
- GitHub Actions workflows use Node 24 versions of the actions (checkout, setup-node, pnpm and Supabase CLI setup).

### Migration note

Artworks that had "starożytność" (ancient times) as their period now have it as their era only; their period has to be set again in each artwork. Styles are kept.

## [0.1.0] - 2026-10-13

First release: the learner signs in, builds a personal database of artworks and browses it as a wall.

### Added

- Sign-in, sign-up and password reset, with a clear message when the email already has an account.
- A start page for signed-out visitors and artwork backgrounds on the auth screens (a random work from a pool of 100).
- The atelier wall: framed artworks laid out by their image size, ordered by recently added or by period with a period rail, with search and a menu.
- Adding an artwork in one form: title, authors, year, type, era, period, style, material, location and notes, with suggestions for category values and a warning about near-duplicates.
- Finding the artwork image in Wikidata and Wikimedia Commons, or adding the learner's own image from a file, a URL or the clipboard.
- Editing an artwork in the same form.
- The artwork view: the image on a stage with an information panel.
- Notes formatted with a visual Markdown editor.
- A trash: artworks are moved to the trash, restored or deleted for good after confirmation.
- A catalogue cross for artworks without an image.
- Loading states for the first load and for images.
- Record numbers (`#0012`) that are never reused.

### Changed

- Every control and the top bar share one height; the top bar runs across the full width in every view.
- Tags are shown without the `#` prefix.
- The mobile menu fits the viewport and locks the page behind it.
- The page behind a dialog or the artwork panel is blurred.

### Fixed

- Dropdown options are picked on pointer release, so scrolling a list on a touch screen no longer selects an option.
- Loading animations are named in every shorthand, so they run in production builds.
- The paste shortcut is drawn as keys in the form hint.
- The Templo Mayor image in the landing pool is replaced with The Great Wave.

### Infrastructure

- Component library in Storybook with design tokens synced from Figma, enforced by Stylelint, and component tests in Vitest browser mode.
- Cloudflare Pages deployment from GitHub Actions: `develop` to the develop site, `main` to production.
- Supabase database with migrations applied from GitHub Actions and a daily keep-alive; separate databases for develop and production.
- Local Supabase in Docker, with migrations replayed from scratch on every pull request.
- Architecture decision records, product requirements and guidelines under `docs/`.

[0.1.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.1.0
[0.2.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.2.0
[0.3.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.3.0
[0.3.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.3.1
[0.4.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.4.0
[0.4.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.4.1
[0.5.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.5.0
[0.6.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.6.0
[0.6.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.6.1
[0.6.2]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.6.2
[0.6.3]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.6.3
[0.7.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.7.0
[0.7.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.7.1
[0.8.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.8.0
[0.9.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.9.0
[0.9.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.9.1
[0.10.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.10.0
[0.10.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.10.1
[0.11.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.11.0
[0.12.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.12.0
[0.13.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.13.0
[0.13.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.13.1
[0.14.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.14.0
[0.15.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.15.0
[0.16.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.16.0
[0.17.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.17.0
[0.18.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.18.0
[0.19.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.19.0
[0.19.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.19.1
[0.20.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.20.0
[0.21.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.21.0
[0.21.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.21.1
[0.21.2]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.21.2
[0.21.3]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.21.3
[0.21.4]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.21.4
[0.22.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.22.0
[0.23.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.23.0
[0.23.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.23.1
[0.24.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.24.0
[0.24.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.24.1
[0.25.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.25.0
[0.26.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.26.0
[0.26.1]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.26.1
[0.26.2]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.26.2
[0.27.0]: https://github.com/kamil-nawrot/study-atelier/releases/tag/v0.27.0
