# @study-atelier/admin

The admin panel of study-atelier, a SvelteKit app (Svelte 5, TypeScript) of its own on Cloudflare Pages ([ADR-0361](../../docs/decisions/0361-build-the-admin-panel-as-a-separate-app.md)). It serves `admin.studyatelier.art` in production and `develop.study-atelier-admin.pages.dev` on DEV, uses the Supabase project of its environment, and lets in only admins (`is_admin()`).

Run commands from the repository root with pnpm (`pnpm dev:admin`), or from this folder:

| Command              | What it does                                                         |
| -------------------- | -------------------------------------------------------------------- |
| `pnpm dev`           | Start the development server on port 5174                            |
| `pnpm check`         | Type check (svelte-check)                                            |
| `pnpm lint`          | Prettier, ESLint, Stylelint, size limits, layout and dependencies    |
| `pnpm test`          | Run unit and component tests once (Vitest)                           |
| `pnpm test:coverage` | Run the tests once and measure coverage into `coverage/`             |
| `pnpm build`         | Production build for Cloudflare Pages, project `study-atelier-admin` |

## Environment variables

Put them in `apps/admin/.env` (ignored by git), with the same values as `apps/web/.env` of the same environment.

| Variable                   | Value                                                  |
| -------------------------- | ------------------------------------------------------ |
| `SUPABASE_URL`             | Project URL, for example `https://abcd.supabase.co`    |
| `SUPABASE_PUBLISHABLE_KEY` | Publishable key from Project Settings, API Keys        |
| `TURNSTILE_SITE_KEY`       | Optional; without it the sign-in form shows no captcha |

Sign in locally with an account listed in `public.admins` of that database. Any other account sees the refusal.
