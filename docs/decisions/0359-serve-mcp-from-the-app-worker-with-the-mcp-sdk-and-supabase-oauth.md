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
- **Who.** Any signed-in user of the environment passes for now; the only tool reads the exhibit catalogue, which every signed-in user can already read. The admin check (`is_admin()` of [ATL-886](https://linear.app/kamil-nawrot/issue/ATL-886)) goes into `serveMcp` in `lib/mcp/mcp-server/mcp-server.ts`, between `requireBearerAuth` and `createMcpHandler`, and answers `403` to a user who is not an admin. Until it is built, the OAuth server is turned on only on DEV.
- **Tool.** `list_exhibits` lists the code, the room, the position and the `hidden` flag of each exhibit from `exhibits`. Names come with ATL-886, which moves the texts into the database.
- **Consent page.** `/oauth/consent` is a page of the app, outside the `(app)` and `(auth)` groups, like `update-password`. It reads `authorization_id`, loads the request with `supabase.auth.oauth.getAuthorizationDetails`, and approves or denies it with `skipBrowserRedirect`, then leaves for the returned URL. A request the user has already approved goes straight back to the client. A signed-out user is sent to `/sign-in?authorization_id=…`, which returns to the consent page after the sign-in. Only an id travels in the address, never a URL, so the sign-in cannot become an open redirect.

### Consequences

- Good: no new service, and the endpoint runs in the existing Pages worker.
- Good: the SDK keeps up with protocol versions; it answers both 2025-era clients and the 2026-07-28 revision.
- Good: the SDK picks a JSON Schema validator for workerd (`@cfworker/json-schema`) by an export condition, so Ajv and `node:*` modules stay out of the worker.
- Bad: two new runtime dependencies in the worker, `@modelcontextprotocol/server` and its `zod` 4, and one round trip to Supabase Auth per MCP request.
- Bad: the worker accepts any Supabase access token of the project, a session token from the app included, not only those issued to an OAuth client. With one read-only tool on public catalogue data this changes nothing; the admin check limits it later.
- Bad: the OAuth server of Supabase is in beta.

## More information

[ATL-887](https://linear.app/kamil-nawrot/issue/ATL-887). Setup and trying the connector: [runbook](../architecture/runbook.md#mcp-connector-in-claudeai). Endpoint and its auth: [architecture](../architecture/README.md#mcp-endpoint). Sources: Supabase "OAuth 2.1 Server" and "MCP Authentication" guides, the claude.ai connector "Authentication" page, and the MCP TypeScript SDK v2 docs on web-standard runtimes.
