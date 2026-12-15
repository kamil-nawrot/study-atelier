import { describe, expect, it } from 'vitest';
import { SUPABASE_URL } from '$app/env/public';
import { GET } from './+server.ts';

describe('/.well-known/oauth-protected-resource/mcp', () => {
	it('names the MCP endpoint and Supabase Auth as its authorization server', async () => {
		const url = new URL('https://app.example.test/.well-known/oauth-protected-resource/mcp');

		const response = (await GET({ url } as never)) as Response;

		expect(response.headers.get('access-control-allow-origin')).toBe('*');
		expect(await response.json()).toMatchObject({
			resource: 'https://app.example.test/mcp',
			authorization_servers: [new URL('/auth/v1', SUPABASE_URL).href]
		});
	});
});
