import {
	getOAuthProtectedResourceMetadataUrl,
	type OAuthProtectedResourceMetadata
} from '@modelcontextprotocol/server';

export const MCP_PATH = '/mcp';

export function mcpResourceUrl(origin: string): URL {
	return new URL(MCP_PATH, origin);
}

export function resourceMetadataUrl(origin: string): string {
	return getOAuthProtectedResourceMetadataUrl(mcpResourceUrl(origin));
}

export function authorizationServer(supabaseUrl: string): string {
	return new URL('/auth/v1', supabaseUrl).href;
}

export function protectedResourceMetadata(
	origin: string,
	supabaseUrl: string
): OAuthProtectedResourceMetadata {
	return {
		resource: mcpResourceUrl(origin).href,
		authorization_servers: [authorizationServer(supabaseUrl)],
		bearer_methods_supported: ['header'],
		resource_name: 'Study Atelier'
	};
}
