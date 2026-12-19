# 0358. Edit curated content in an admin area and through MCP without a release

- Status: accepted
- Date: 2026-12-15

## Context and problem statement

The app holds content curated by the owner and shared by all learners: the names, descriptions and curiosities of the exhibits of Ekspozycja ([ADR-0160](0160-gamify-learning-as-a-museum-career.md)), the albums ([ADR-0347](0347-offer-curated-albums-of-artworks-to-take-into-the-atelier.md)) and the engravings. All of it lives in the repository: the exhibit texts in `pl.ts` and `curiosities.ts`, the albums as files in `apps/web/static/albums/`, the engravings in `apps/web/static/exhibits/`. Every change, even one sentence, needs an issue, a pull request and a release. The owner also reads the learners' feedback in an hourly mail digest ([ADR-0076](0076-collect-feedback-in-a-table-from-a-menu-dialog.md)) and sets the in-app announcements with SQL.

The owner asked for an admin area and an MCP server for Claude, so that curated content changes without a release ([ATL-881](https://linear.app/kamil-nawrot/issue/ATL-881)).

## Decision drivers

- A text change should reach learners without a release; feature work is slow and the scale of content changes is small.
- Claude writes most first versions of content and the owner tweaks them; the owner works mostly in Claude Projects.
- No text reaches learners before the owner has read it.
- This is the first place where anyone writes data shared by all learners, so a mistake in RLS would reach everyone.
- Zero running cost ([ADR-0006](0006-zero-cost-hosting.md)).

## Considered options

1. Keep curated content in the repository and release every change.
2. Move it into the database, edited in an admin area of the app and through an MCP endpoint, with drafts.
3. The same as 2 without MCP; Claude writes with the secret key from a local session.
4. The same as 2 with Supabase's hosted MCP server instead of an own endpoint.

## Decision outcome

The owner chose option 2 on 2026-12-15. Option 3 does not reach Claude Projects; option 4 gives SQL access to the whole production database, learners' data included.

**Admin role.** A table `admins` holds the user ids of admins, and a function `is_admin()` checks it in the RLS policies of the admin data. An admin is granted with one SQL statement in the SQL Editor; the change works at once and is covered by SQL tests.

**Drafts and publishing.** Every curated item has its published version and an optional draft, from the first slice on. Learners see only the published version, also while a draft exists. The unit of publishing is one item: an exhibit (its name, description and curiosities together) or an album; there is no batch publish. Only the last published version is kept; history may come later.

**The database is the only source.** A migration inserts today's exhibit texts as published, separately on DEV and production, and removes them from the code. The two environments are independent afterwards: content is not synchronised between them. A new exhibit gets its first texts in its own migration, next to its condition in code; later changes go through the admin area or MCP. A SQL test checks that every exhibit has a published name and description. Interface texts, such as the `count` label of an exhibit, stay in `pl.ts`.

**MCP.** An MCP endpoint at `/mcp` in the same SvelteKit app on Cloudflare Pages, like the image proxy of [ADR-0223](0223-read-colours-of-linked-images-through-an-image-proxy.md), so it is reachable from claude.ai as a custom connector without a new service. Sign-in uses Supabase Auth as the OAuth 2.1 server with dynamic client registration and a consent page in the app. Only admins can use it, and every request acts as the signed-in admin under RLS. Through MCP Claude reads content and writes drafts; it cannot publish, and it has no access to feedback or other learner data.

**Admin area.** `/admin`, open only to admins:

- the exhibit texts, and later the albums: a list that marks items with unpublished changes, an editor of the draft, publishing and discarding a draft;
- feedback: a list to read, newest first, with a filter by kind, the author's email, the date and the browser, the reports since the admin's last visit marked as new; no status, since reports are followed in Linear; the mail digest stays until the owner turns it off;
- announcements: each is sent once with its title, body and time window and cannot be edited afterwards; the list shows scheduled, running, ended and withdrawn ones; "Wycofaj" stops a scheduled one before it shows or ends a running one at once, and a corrected one is sent as a new announcement.

**Images.** The images of albums and, later, engravings move to Cloudflare R2 rather than Supabase Storage: R2 has no egress fees within a free tier of 10 GB stored, 1 million writes and 10 million reads a month, and is served from a subdomain of `studyatelier.art`. Enabling R2 needs a payment method on the Cloudflare account and the owner's explicit approval. Learners' own images stay in Supabase Storage.

**Order.** In 0.28: the exhibit texts in the database, MCP (starting with an end-to-end sign-in prototype on DEV), `/admin` for the exhibit texts, feedback and announcements in `/admin`, then the design and build of albums. Engravings, starter lists such as places, and feedback through MCP are ideas for later.

### Consequences

- Good: a text or an album reaches learners without a release, and Claude can draft content from Claude Projects.
- Good: the owner reads feedback and sends announcements without the mail digest or SQL.
- Bad: the repository no longer shows the curated texts, and a typo or an overwritten text cannot be restored without the database backup.
- Bad: a new exhibit has two parts, its condition in code and its texts in the database.
- Bad: an admin role and an OAuth sign-in are new attack surface on production; RLS of the admin data is covered by SQL tests, and MCP cannot publish.
- Bad: the OAuth server of Supabase was in beta when this was decided, and connector sign-in flows are reported to fail for some developers; the MCP issue starts with a prototype for this reason.

Note on [ADR-0344](0344-give-claude-a-read-only-login-to-the-production-database.md), which rejected a login of Claude to the production database: the MCP access is not that access. It signs in as a separate admin account, not the owner's, and acts under RLS like any user of the app; it reads and writes only curated content, never learner data; it writes only drafts, which the owner publishes; and it needs no database login and no token with rights over the whole Supabase account.

## More information

Spike [ATL-881](https://linear.app/kamil-nawrot/issue/ATL-881) with the objections and the owner's answers. Build issues: [ATL-886](https://linear.app/kamil-nawrot/issue/ATL-886) (exhibit texts in the database), [ATL-887](https://linear.app/kamil-nawrot/issue/ATL-887) (MCP), [ATL-888](https://linear.app/kamil-nawrot/issue/ATL-888) (`/admin` for exhibit texts), [ATL-889](https://linear.app/kamil-nawrot/issue/ATL-889) (feedback and announcements), [ATL-890](https://linear.app/kamil-nawrot/issue/ATL-890) (design of albums in the database), [ATL-891](https://linear.app/kamil-nawrot/issue/ATL-891) (albums). Ideas: [ATL-892](https://linear.app/kamil-nawrot/issue/ATL-892) (engravings), [ATL-893](https://linear.app/kamil-nawrot/issue/ATL-893) (starter lists), [ATL-894](https://linear.app/kamil-nawrot/issue/ATL-894) (feedback through MCP). Requirements R-365 to R-371.
