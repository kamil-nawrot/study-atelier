# 0361. Build the admin panel as a separate app

- Status: accepted
- Date: 2026-12-19

## Context and problem statement

[ADR-0358](0358-edit-curated-content-in-an-admin-area-and-through-mcp-without-a-release.md) placed the admin area at `/admin` in the learner app: the exhibit texts, feedback and announcements, open only to admins. Before the first screen was built ([ATL-888](https://linear.app/kamil-nawrot/issue/ATL-888), [ATL-889](https://linear.app/kamil-nawrot/issue/ATL-889)), the question came up where the panel lives: a route group in `apps/web` or an app of its own ([ATL-896](https://linear.app/kamil-nawrot/issue/ATL-896)).

## Decision drivers

- Nothing of the panel should reach the learner's bundle or depend on the learner app's layout.
- The panel needs its own layout: a side menu with sections and their sub-pages, not the atelier's rail, bottom bar and drawer.
- The owner signs in to the panel with a separate account, `admin@studyatelier.art`, and wants to stay signed in as a learner in the app at the same time.
- The panel should deploy without a release of the learner app, and the other way round.
- Zero running cost ([ADR-0006](0006-zero-cost-hosting.md)).

## Considered options

1. A route group `/admin` in `apps/web`, as ADR-0358 planned.
2. A SvelteKit app of its own, `apps/admin`, at `admin.studyatelier.art`, on the same Supabase project per environment.

## Decision outcome

The owner chose option 2 on 2026-12-19.

- **The app.** `apps/admin` is a SvelteKit app with Svelte 5 on Cloudflare Pages, set up like `apps/web`: a single-page app with Supabase Auth in the browser ([ADR-0016](0016-supabase-auth-in-the-browser.md)), the feature modules and limits of [ADR-0126](0126-organise-the-web-app-in-feature-modules-with-enforced-limits.md), the components and tokens of `packages/ui`, and its own Polish dictionary.
- **Addresses.** Production at `https://admin.studyatelier.art`, a custom domain of the Pages project `study-atelier-admin`; DEV at `https://develop.study-atelier-admin.pages.dev`. CI deploys it like the learner app: `develop` to DEV, `main` to production, and creates the project when it is missing.
- **Sign-in.** Email and password only, with the same Turnstile widget as the learner app, and no sign-up: an admin account is created in the learner app and granted in SQL ([ADR-0358](0358-edit-curated-content-in-an-admin-area-and-through-mcp-without-a-release.md)). A signed-in user who is not an admin (`is_admin()`) sees only a short refusal and can sign out. RLS stays the real protection; the refusal only keeps the screens away.
- **Two sessions.** The browser keeps the session of Supabase Auth per origin, so the panel and the app each hold their own; signing out of one leaves the other signed in.
- **Layout.** A side menu with Eksponaty, Zgłoszenia and Komunikaty and signing out; below 768 px the sections move to a bar at the bottom of the screen, as in the learner app ([ADR-0252](0252-overhaul-the-app-on-a-phone.md)).
- **Shared code.** What both apps need moves into workspace packages, only as much as the panel needs now: `packages/database` holds the generated `database.types.ts`, the typed Supabase client factory and the session helpers; the Turnstile widget and the Polish texts of the library move into `packages/ui`. Each app keeps its own `lib/shared/data/supabase/supabase.ts`, so only `*-data.ts` files still call Supabase. The album format follows with [ATL-891](https://linear.app/kamil-nawrot/issue/ATL-891).
- **What stays.** `/mcp` and `/oauth/consent` stay in the learner app, because Supabase builds the consent address from the single Site URL of a project ([ADR-0359](0359-serve-mcp-from-the-app-worker-with-the-mcp-sdk-and-supabase-oauth.md)).

### Consequences

- Good: the learner's bundle holds nothing of the panel, and the panel's layout is free of the atelier's.
- Good: the owner is signed in as a learner and as admin at once, in two tabs of one browser.
- Good: the panel and the app deploy independently; a panel change needs no release of the app.
- Bad: a second Pages project, deployed by a second CI job, and its own checks in `pnpm verify` and CI.
- Bad: shared code lives in packages, so a change to the database types or the client touches both apps.
- Bad: one more redirect URL in Supabase Auth and one more hostname in the Turnstile widget per environment, and a custom domain in production, all set by hand ([runbook](../architecture/runbook.md#admin-panel)).

## More information

Issue [ATL-896](https://linear.app/kamil-nawrot/issue/ATL-896); it changes where the admin area of ADR-0358 lives, while its sections, drafts, publishing and roles stay as decided there. The screens follow in [ATL-888](https://linear.app/kamil-nawrot/issue/ATL-888) and [ATL-889](https://linear.app/kamil-nawrot/issue/ATL-889).
