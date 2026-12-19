# 0359. Serve MCP from the app's worker with the MCP SDK and Supabase OAuth

- Status: proposed
- Date: 2026-12-15

## Context and problem statement

[ADR-0358](0358-edit-curated-content-in-an-admin-area-and-through-mcp-without-a-release.md) puts an MCP endpoint at `/mcp` in the SvelteKit app on Cloudflare Pages, with Supabase Auth as the OAuth 2.1 server, so that claude.ai can reach it as a custom connector. [ATL-887](https://linear.app/kamil-nawrot/issue/ATL-887) starts with an end-to-end prototype on DEV. Building it needs a few technical choices: how the endpoint speaks MCP, how it checks the token, where the consent page lives and how it gets a signed-in user.

## Decision drivers

- claude.ai connects only over Streamable HTTP. It finds the authorization server through the protected resource metadata (RFC 9728), which the `WWW-Authenticate` header of a `401` points to, and registers itself with dynamic client registration.
- The worker runs on workerd with only `nodejs_als`, has little CPU time per request on the free plan, and keeps no state between requests.
- Every request acts as the signed-in user under RLS, never with the secret key (ADR-0358).
- The app's sign-in lives in the browser ([ADR-0016](0016-supabase-auth-in-the-browser.md)), and server-side rendering is off.

## Considered options

For the protocol:

1. The MCP TypeScript SDK v2 (`@modelcontextprotocol/server`), with `createMcpHandler` in stateless mode and its bearer-auth helpers.
2. The SDK v1 (`@modelcontextprotocol/sdk`) with `WebStandardStreamableHTTPServerTransport`. v1 only gets fixes since v2 came out on 2026-07-27.
3. `createMcpHandler` from Cloudflare's `agents` package, which wraps the SDK and adds Durable Objects that the endpoint does not need.
4. JSON-RPC written by hand. It is small for one tool, but it has to follow protocol versions and edge cases by hand.

For the token:

1. Ask Supabase Auth (`GET /auth/v1/user`) on every request, as the image proxy does ([ADR-0223](0223-read-colours-of-linked-images-through-an-image-proxy.md)).
2. Verify the JWT in the worker against the project's JWKS. This needs asymmetric signing keys, which the projects may not use yet.

## Decision outcome

Proposed: the SDK v2 and asking Supabase Auth, because both work on the current projects without new settings and keep the code small.

- **Routes.** `src/routes/mcp/+server.ts` answers `GET`, `POST` and `DELETE`. `src/routes/.well-known/oauth-protected-resource/mcp/+server.ts` serves the metadata: the resource is `<origin>/mcp`, and the only authorization server is `<SUPABASE_URL>/auth/v1`, the issuer of Supabase Auth. Both are thin; the code lives in the module `lib/mcp`.
- **Protocol.** For each request the worker creates a new `McpServer` with its tools and passes the request to `createMcpHandler`. Nothing is kept between requests: no MCP session, no Durable Object.
- **Token.** `requireBearerAuth` from the SDK checks the `Authorization` header with a verifier that asks `GET /auth/v1/user` with the publishable key. A refused token gets `401` with `resource_metadata` in `WWW-Authenticate`; a failure of Supabase gets `500`, so claude.ai does not ask for a new sign-in when Supabase is down. The token then reads PostgREST through `supabase-js` (`accessToken` option), so RLS applies as for the user in the app.
- **Who.** Only admins use `/mcp`. `serveMcp` in `lib/mcp/mcp-server/mcp-server.ts` calls `is_admin()` ([ATL-886](https://linear.app/kamil-nawrot/issue/ATL-886)) with the user's token, under RLS, between `requireBearerAuth` and `createMcpHandler` (`lib/mcp/admin-data/admin-data.ts`). A valid token of a user who is not an admin gets `403` with `access_denied`; a failed check gets `500`.
- **Tools.** Each tool reads or writes PostgREST with the admin's token, so RLS decides what it can do; none publishes or discards a draft, and none reads learner data. Their descriptions are written for Claude: what the texts are for, that they are Polish, and that the owner publishes in `/admin`.
  - `list_exhibits` lists the code, the published name from `exhibit_texts` (empty when an exhibit has none), the room, the position, the `hidden` flag and whether a draft exists, for each exhibit from `exhibits`.
  - `get_exhibit` takes a `code` and returns the number of tiers of the exhibit, its published texts and its draft (or `null`): the name, the description and the curiosities with their tier, text and source. An unknown code is a tool error.
  - `save_exhibit_draft` takes a `code`, a `name`, an `about` and the `curiosities`, and writes the whole draft of the exhibit. It checks the input against the constraints of the tables first (text not empty, a source matching `^https?://\S+$`, whole tiers from 1, each tier once) and returns every problem in one error. The write is one call of `save_exhibit_draft(exhibit_code, draft_name, draft_about, draft_curiosities)`, a `security invoker` function that relies on the draft-only RLS of [ATL-886](https://linear.app/kamil-nawrot/issue/ATL-886): it refuses a caller who is not an admin, an unknown code (`PT404`) and a tier beyond the exhibit's tiers, and returns `false` without writing when the texts equal the published version, so an existing draft also stays as it was. Otherwise it deletes the draft and inserts the new one in the same transaction. The tiers of a draft need not match the published tiers: a curiosity may go to any tier of the exhibit, at most one per tier, because curiosities are added over time ([ADR-0160](0160-gamify-learning-as-a-museum-career.md)) and the draft replaces the published curiosities as a whole when the owner publishes.
- **Consent page.** `/oauth/consent` is a page of the app, outside the `(app)` and `(auth)` groups, like `update-password`. It reads `authorization_id`, loads the request with `supabase.auth.oauth.getAuthorizationDetails`, and approves or denies it with `skipBrowserRedirect`, then leaves for the returned URL. A request the user has already approved goes straight back to the client. A signed-out user is sent to `/sign-in?authorization_id=…`, which returns to the consent page after the sign-in. Only an id travels in the address, never a URL, so the sign-in cannot become an open redirect.

### Consequences

- Good: no new service, and the endpoint runs in the existing Pages worker.
- Good: the SDK keeps up with protocol versions; it answers both 2025-era clients and the 2026-07-28 revision.
- Good: the SDK picks a JSON Schema validator for workerd (`@cfworker/json-schema`) by an export condition, so Ajv and `node:*` modules stay out of the worker.
- Bad: two new runtime dependencies in the worker, `@modelcontextprotocol/server` and its `zod` 4, and one round trip to Supabase Auth per MCP request.
- Bad: the worker accepts any Supabase access token of the project, a session token from the app included, not only those issued to an OAuth client. The admin check limits it to the admins' own tokens.
- Bad: the OAuth server of Supabase is in beta.

## More information

[ATL-887](https://linear.app/kamil-nawrot/issue/ATL-887). Setup and trying the connector: [runbook](../architecture/runbook.md#mcp-connector-in-claudeai). Endpoint and its auth: [architecture](../architecture/README.md#mcp-endpoint). Sources: Supabase "OAuth 2.1 Server" and "MCP Authentication" guides, the claude.ai connector "Authentication" page, and the MCP TypeScript SDK v2 docs on web-standard runtimes.
