import { afterEach, describe, expect, it, vi } from 'vitest';
import { OAuthError } from '@modelcontextprotocol/server';
import { supabaseTokenVerifier } from './token-verifier.ts';

const config = { supabaseUrl: 'https://project.example.test', publishableKey: 'publishable' };

function jwt(claims: Record<string, unknown>): string {
	const payload = btoa(JSON.stringify(claims))
		.replace(/\+/g, '-')
		.replace(/\//g, '_')
		.replace(/=+$/, '');
	return `header.${payload}.signature`;
}

function answer(status: number): void {
	vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status })));
}

describe('supabaseTokenVerifier', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('asks Supabase Auth about the token and reads its claims', async () => {
		answer(200);
		const token = jwt({
			sub: 'user-id',
			exp: 1900000000,
			client_id: 'client',
			scope: 'email openid'
		});

		const info = await supabaseTokenVerifier(config).verifyAccessToken(token);

		expect(fetch).toHaveBeenCalledWith(new URL('https://project.example.test/auth/v1/user'), {
			headers: { apikey: 'publishable', authorization: `Bearer ${token}` }
		});
		expect(info).toEqual({
			token,
			clientId: 'client',
			scopes: ['email', 'openid'],
			expiresAt: 1900000000,
			extra: { userId: 'user-id' }
		});
	});

	it('accepts a session token without a client and scopes', async () => {
		answer(200);

		const info = await supabaseTokenVerifier(config).verifyAccessToken(jwt({ exp: 1 }));

		expect(info.clientId).toBe('');
		expect(info.scopes).toEqual([]);
	});

	it('refuses a token Supabase Auth refuses', async () => {
		answer(403);

		await expect(supabaseTokenVerifier(config).verifyAccessToken(jwt({}))).rejects.toMatchObject({
			code: 'invalid_token'
		});
	});

	it('reports a server error when Supabase Auth fails or does not answer', async () => {
		answer(503);
		await expect(supabaseTokenVerifier(config).verifyAccessToken(jwt({}))).rejects.toMatchObject({
			code: 'server_error'
		});

		vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
		await expect(supabaseTokenVerifier(config).verifyAccessToken(jwt({}))).rejects.toMatchObject({
			code: 'server_error'
		});
	});

	it('refuses a token that is not a JWT', async () => {
		answer(200);

		await expect(supabaseTokenVerifier(config).verifyAccessToken('opaque')).rejects.toBeInstanceOf(
			OAuthError
		);
		await expect(
			supabaseTokenVerifier(config).verifyAccessToken('a.not-json.c')
		).rejects.toMatchObject({ code: 'invalid_token' });
	});
});
