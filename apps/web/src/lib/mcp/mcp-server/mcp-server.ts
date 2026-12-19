import {
	createMcpHandler,
	McpServer,
	requireBearerAuth,
	type AuthInfo,
	type CallToolResult
} from '@modelcontextprotocol/server';
import { checkAdmin } from '#lib/mcp/admin-data/admin-data.ts';
import { registerExhibitTools } from '#lib/mcp/exhibit-tools/exhibit-tools.ts';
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
				'Lists the exhibits of Ekspozycja, the museum career of Study Atelier, a Polish app for learning art history: for each exhibit its code, its published name (in Polish), its room, its position in the room, whether it stays hidden until the learner finds it, and whether it has a draft of its texts that the owner has not published yet. get_exhibit reads the texts of one exhibit and save_exhibit_draft writes its draft.',
			annotations: { readOnlyHint: true, openWorldHint: false }
		},
		() => exhibitsTool(config, authInfo)
	);
	registerExhibitTools(server, config, authInfo?.token ?? '');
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
