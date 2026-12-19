# Runbook

What the owner does when the app breaks, a release goes wrong, a key leaks, or a planned break is coming. The accounts and settings named here are described in [hosted environments](hosted-environments.md) and [backups](backups.md).

## First checks

Go through these in order before changing anything:

1. **Is it everyone or one learner?** Open the production app in a private window and sign in with a test account.
2. **Alerts:** the UptimeRobot email (the app or the Supabase health monitor is down) and new issues in Sentry for the environment `production`, with their release.
3. **Status pages** of the services the app depends on: Supabase (status.supabase.com), Cloudflare (www.cloudflarestatus.com), Scaleway (status.scaleway.com) for auth emails, and GitHub (www.githubstatus.com) for deployments and the scheduled workflows.
4. **Supabase logs:** Logs Explorer in the production project, `auth_logs` for sign-in and email problems, `postgres_logs` for database errors. A paused project shows in the project's home page.
5. **The last deployment:** Cloudflare, Workers & Pages, `study-atelier`, Deployments (`study-atelier-admin` for the admin panel). A problem that started with a release points at that release.

## Telling learners

- **In the app:** add a row to the `announcements` table of the production project (Table Editor): `body` (at most 300 characters), optional `title` (at most 80), `starts_at` (default now) and optional `ends_at`. Every signed-in learner sees it under the top bar until `ends_at` or until they close it on their device ([ADR-0145](../decisions/0145-show-announcements-from-a-table.md)). End it by setting `ends_at` to now.
- An announcement is read from Supabase, so it does not show while Supabase itself is down; then the app does not work at all, and the start page and the status pages are what learners see.
- **Planned break:** add the announcement at least a day before, with `starts_at` now and `ends_at` at the end of the break.
- **Personal data breach** (a leaked secret key or database password, data seen by someone who should not see it): report it to the Prezes UODO within 72 hours of learning about it (GDPR art. 33). When the breach is likely to put learners at high risk, tell the affected learners by email as well (art. 34). Write down what happened, when, and what was done, whether or not it is reported.

## Closing sign-up for a while

Supabase, production project, Authentication, Sign In / Providers: turn off "Allow new users to sign up". Signed-in learners and existing accounts keep working; the sign-up form shows an error. Turn it on again when the cause is fixed. For a flood of bot sign-ups, check first that captcha protection is still on ([Captcha](hosted-environments.md#captcha)).

## Rolling back a release

1. **The app:** Cloudflare, Workers & Pages, `study-atelier`, Deployments: open the previous production deployment and roll back to it. The app is back to the previous build within a minute; learners with an open tab get the "new version" notice and reload.
2. **The database:** migrations only go forward. A release may rename or drop what the previous build uses ([ADR-0283](../decisions/0283-rename-or-drop-database-objects-in-one-release.md)), so before rolling the app back check the release's migrations: the previous build works on the new schema only if they only added things. Restore the database only when data was damaged: take the encrypted dump the release saved before migrating and follow [Bringing a backup back](backups.md#bringing-a-backup-back). Everything learners saved after the dump is lost, so tell them first.
3. **The code:** revert the release's changes on `develop` in a `fix` pull request, and ship it as a hotfix through `main`.

## Rotating a leaked key

Rotate first, then look for the cause. A key pasted in a public place counts as leaked.

| Key                        | Where to rotate                                                              | Where to update after                                                                       |
| -------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Supabase secret key        | Supabase, Project Settings, API Keys: create a new one, revoke the old       | GitHub environment secret `SUPABASE_SECRET_KEY`                                             |
| Supabase database password | Supabase, Project Settings, Database: reset the password                     | GitHub environment secret `SUPABASE_DB_PASSWORD`                                            |
| Supabase access token      | Supabase, Account, Access Tokens                                             | GitHub environment secret `SUPABASE_ACCESS_TOKEN`                                           |
| Scaleway SMTP key          | Scaleway, IAM, application `study-atelier-smtp`: new API key, delete the old | Supabase SMTP settings (password); GitHub `production` secret `SMTP_PASSWORD`               |
| Turnstile secret key       | Cloudflare, Turnstile, widget `study-atelier`: rotate the secret             | Supabase captcha settings of both projects                                                  |
| Cloudflare API token       | Cloudflare, My Profile, API Tokens: roll                                     | GitHub secret `CLOUDFLARE_API_TOKEN`                                                        |
| Sentry auth token          | Sentry, Settings, Auth Tokens: revoke, create                                | GitHub `production` secret `SENTRY_AUTH_TOKEN`                                              |
| Backup `age` key           | Generate a new key pair ([backups](backups.md#the-key))                      | GitHub `production` variable `BACKUP_AGE_RECIPIENT`; keep the old private key for old dumps |

The publishable key, the Turnstile site key and the Sentry DSN are public by design and need no rotation.

## Limits to watch each month

Check the usage pages once a month and before a wave of new learners:

| Service          | Where                                     | Limit on the current plan                                                                                    |
| ---------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Supabase         | Organization, Usage                       | Free plan: 500 MB database, 1 GB file storage, 5 GB egress; the project pauses after a week without activity |
| Cloudflare Pages | Workers & Pages, `study-atelier`, Metrics | 100,000 worker requests a day ([load and limits](hosted-environments.md#load-and-limits))                    |
| Scaleway TEM     | Transactional Email, Statistics           | 300 emails a month free, then paid per thousand                                                              |
| Sentry           | Settings, Subscription, Usage             | the event quota of the Developer plan; dropped events show there                                             |
| GitHub Actions   | Actions tab                               | free for the public repository; watch for failing scheduled workflows instead                                |

A limit that comes close is a reason to open an issue before it is reached, not to change plans in a hurry.

## Admin panel

The admin panel is its own app, `apps/admin`, on the Pages project `study-atelier-admin` ([ADR-0361](../decisions/0361-build-the-admin-panel-as-a-separate-app.md)). CI creates the project on the first deploy and deploys it like the learner app; these steps are done by hand once per environment, and the panel's sign-in fails until they are.

### DEV

1. Merge the pull request that adds the panel and wait for the `Deploy the admin panel to Cloudflare Pages` job of the push to `develop`. It creates the project `study-atelier-admin` and serves the panel at `https://develop.study-atelier-admin.pages.dev`.
2. Supabase, the develop project, Authentication, URL Configuration: add `https://develop.study-atelier-admin.pages.dev/**` to the redirect URLs. Leave the Site URL on the learner app, since the OAuth consent of `/mcp` is built from it.
3. Cloudflare, Turnstile, widget `study-atelier`, Settings: add the hostname `develop.study-atelier-admin.pages.dev`. Without it the widget refuses the panel and Supabase answers every sign-in with a captcha error.
4. Make the admin account an admin in the develop project, if it is not one yet: sign up `admin@studyatelier.art` in the develop learner app, then in the SQL Editor run `insert into public.admins (user_id) select id from auth.users where email = 'admin@studyatelier.art';`.
5. Check: open the panel, sign in as admin and see Eksponaty, Zgłoszenia and Komunikaty; sign in with a learner account and see the refusal; sign in to the learner app in another tab and see both stay signed in.

### Production

1. After the release that brings the panel, wait for the same job of the push to `main`. The production deployment is served at `https://study-atelier-admin.pages.dev`.
2. Cloudflare, Workers & Pages, `study-atelier-admin`, Custom domains: add `admin.studyatelier.art`. Cloudflare adds the DNS record, since the zone is on Cloudflare; wait until the domain shows as active.
3. Supabase, the production project, Authentication, URL Configuration: add `https://admin.studyatelier.art/**` to the redirect URLs, and keep the Site URL `https://studyatelier.art`.
4. Cloudflare, Turnstile, widget `study-atelier`, Settings: add the hostname `admin.studyatelier.art`.
5. Optional, like `study-atelier.pages.dev` in [Domain](hosted-environments.md#domain): a Bulk Redirect from `study-atelier-admin.pages.dev` to `https://admin.studyatelier.art`, without subdomains, so the DEV address is untouched.
6. Make `admin@studyatelier.art` an admin in the production project with the same SQL as on DEV, and check as on DEV.

To take the panel offline, delete the custom domain or the project in Cloudflare; the learner app is not affected. Taking an account's admin role away is one `delete from public.admins` in the SQL Editor; it works at once, also for `/mcp`.

## MCP connector in claude.ai

The MCP endpoint `/mcp` lets Claude in claude.ai work on curated content ([MCP endpoint](README.md#mcp-endpoint)). Supabase Auth of each environment is its OAuth server; nothing of it is applied by CI, so each Supabase project is set up by hand. Only admins, the users listed in `admins`, can use `/mcp`; any other signed-in user can sign in to the connector but gets `403` from the endpoint. Add the user to `admins` of the environment before connecting.

### Turning on the OAuth server in a Supabase project

1. Check the dashboard first: Authentication, OAuth Server. Note whether it is still marked as beta and whether the project's plan or usage page shows any charge for it. On 2026-12-15 the Supabase docs called it a beta available on all plans; the users it signs in count as monthly active users.
2. Authentication, URL Configuration: the Site URL is the app of that environment (`https://develop.study-atelier.pages.dev` on `develop`, `https://studyatelier.art` in production). Supabase builds the consent address from it.
3. Authentication, OAuth Server: turn on the OAuth server, set the Authorization Path to `/oauth/consent`, and turn on dynamic client registration (claude.ai registers itself as a client on every new connection).
4. Optional, recommended by Supabase for OAuth: Project Settings, JWT Keys, move to asymmetric signing keys (RS256 or ES256). The endpoint works with either, since it asks Supabase Auth about every token.
5. Check: open `https://<project ref>.supabase.co/.well-known/oauth-authorization-server/auth/v1` and see a JSON document with `issuer` `https://<project ref>.supabase.co/auth/v1`, a `registration_endpoint`, and `S256` in `code_challenge_methods_supported`. Then open `https://<app>/.well-known/oauth-protected-resource/mcp` and see `resource` `https://<app>/mcp` and that issuer in `authorization_servers`.

### Adding the connector in claude.ai

1. claude.ai, Settings (or Customize), Connectors: Add, Add custom connector. Name `Study Atelier DEV`, URL `https://develop.study-atelier.pages.dev/mcp`, no client id or secret (claude.ai registers itself).
2. Connect: claude.ai opens the sign-in of Supabase, which sends the browser to `/oauth/consent` of the app. Sign in there if asked, check that the page names the client and returns to `claude.ai`, and choose "Zezwól". claude.ai's callback is `https://claude.ai/api/mcp/auth_callback`; dynamic registration gives it to Supabase by itself.
3. In a chat with the connector on, ask for the list of exhibits: Claude calls `list_exhibits` and gets the codes, names, rooms and positions. A user who is not an admin gets an error instead (`403` from `/mcp`).
4. When the connection fails, claude.ai shows an `ofid_…` reference in the address; note it with the time. Supabase, Logs Explorer, `auth_logs` shows the registration, authorization and token requests; Cloudflare, Workers & Pages, `study-atelier`, the deployment's real-time logs show the requests to `/mcp`.

### Taking access back

- One connection: Supabase, Authentication, OAuth Apps, delete the client claude.ai registered. Its refresh tokens stop working, so claude.ai asks for a new sign-in once its access token expires.
- All connections of an environment: Authentication, OAuth Server, turn the OAuth server off, so no client can sign in or refresh a token.
- Either way an access token already issued keeps working until it expires, at most an hour, because `/mcp` accepts every token Supabase Auth still accepts. To cut it at once, sign the user out of all sessions in Authentication, Users.
