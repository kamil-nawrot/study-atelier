import {
	createMcpHandler,
	McpServer,
	requireBearerAuth,
	type AuthInfo,
	type CallToolResult
} from '@modelcontextprotocol/server';
import { checkAdmin } from '#lib/mcp/admin-data/admin-data.ts';
import { listExhibits } from '#lib/mcp/exhibits-data/exhibits-data.ts';
import { resourceMetadataUrl } from '#lib/mcp/protected-resource/protected-resource.ts';
import { supabaseTokenVerifier } from '#lib/mcp/token-verifier/token-verifier.ts';
import type { McpConfig } from '#lib/mcp/types/mcp-config.ts';

async function exhibitsTool(config: McpConfig, authInfo?: AuthInfo): Promise<CallToolResult> {
	const result = await listExhibits(authInfo?.token ?? '', config);
	if ('error' in result) {
		return { isError: true, content: [{ type: 'text', text: result.error }] };
	}
	return { content: [{ type: 'text', text: JSON.stringify(result.exhibits) }] };
}

function curatedContentServer(config: McpConfig, authInfo?: AuthInfo): McpServer {
	const server = new McpServer({ name: 'study-atelier', version: __APP_RELEASE__ });
	server.registerTool(
		'list_exhibits',
		{
			title: 'List exhibits',
			description:
				'Lists the exhibits of the museum career (Ekspozycja) in Study Atelier: the code, the published name, the room, the position in the room and whether the exhibit is hidden until found.',
			annotations: { readOnlyHint: true, openWorldHint: false }
		},
		() => exhibitsTool(config, authInfo)
	);
	return server;
}

function oauthError(status: number, error: string, description: string): Response {
	return Response.json({ error, error_description: description }, { status });
}

async function refuseNonAdmin(token: string, config: McpConfig): Promise<Response | undefined> {
	const result = await checkAdmin(token, config);
	if ('error' in result) return oauthError(500, 'server_error', 'The admin check failed');
	if (!result.admin) return oauthError(403, 'access_denied', 'Only admins can use this server');
	return undefined;
}

export async function serveMcp(request: Request, config: McpConfig): Promise<Response> {
	const gate = requireBearerAuth({
		verifier: supabaseTokenVerifier(config),
		resourceMetadataUrl: resourceMetadataUrl(new URL(request.url).origin)
	});
	const authInfo = await gate(request);
	if (authInfo instanceof Response) return authInfo;
	const refusal = await refuseNonAdmin(authInfo.token, config);
	if (refusal) return refusal;
	const handler = createMcpHandler(() => curatedContentServer(config, authInfo));
	return handler.fetch(request, { authInfo });
}
