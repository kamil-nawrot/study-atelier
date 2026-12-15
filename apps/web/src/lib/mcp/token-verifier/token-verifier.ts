import { OAuthError, OAuthErrorCode, type OAuthTokenVerifier } from '@modelcontextprotocol/server';
import type { McpConfig } from '#lib/mcp/types/mcp-config.ts';

type TokenClaims = {
	sub?: string;
	exp?: number;
	client_id?: string;
	scope?: string;
};

function tokenClaims(token: string): TokenClaims {
	const payload = token.split('.')[1];
	if (!payload) throw new OAuthError(OAuthErrorCode.InvalidToken, 'The token is not a JWT');
	try {
		const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
		return JSON.parse(json) as TokenClaims;
	} catch {
		throw new OAuthError(OAuthErrorCode.InvalidToken, 'The token is not a JWT');
	}
}

async function askSupabase(token: string, config: McpConfig): Promise<Response> {
	try {
		return await fetch(new URL('/auth/v1/user', config.supabaseUrl), {
			headers: { apikey: config.publishableKey, authorization: `Bearer ${token}` }
		});
	} catch {
		throw new OAuthError(OAuthErrorCode.ServerError, 'Supabase Auth did not answer');
	}
}

export function supabaseTokenVerifier(config: McpConfig): OAuthTokenVerifier {
	return {
		async verifyAccessToken(token) {
			const response = await askSupabase(token, config);
			if (response.status >= 500) {
				throw new OAuthError(OAuthErrorCode.ServerError, 'Supabase Auth failed');
			}
			if (!response.ok) {
				throw new OAuthError(OAuthErrorCode.InvalidToken, 'Supabase Auth refused the token');
			}
			const claims = tokenClaims(token);
			return {
				token,
				clientId: claims.client_id ?? '',
				scopes: claims.scope?.split(' ').filter(Boolean) ?? [],
				expiresAt: claims.exp,
				extra: { userId: claims.sub }
			};
		}
	};
}
