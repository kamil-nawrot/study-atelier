import { afterEach, describe, expect, it, vi } from 'vitest';
import { serveMcp } from './mcp-server.ts';

const config = { supabaseUrl: 'https://project.example.test', publishableKey: 'publishable' };
const token = `header.${btoa(JSON.stringify({ sub: 'user-id', exp: 4102444800 }))}.signature`;

function rpc(body: unknown, headers: Record<string, string> = {}): Request {
	return new Request('https://app.example.test/mcp', {
		method: 'POST',
		headers: {
			accept: 'application/json, text/event-stream',
			'content-type': 'application/json',
			'mcp-protocol-version': '2025-11-25',
			...headers
		},
		body: JSON.stringify(body)
	});
}

function stubSupabase(exhibits: Response): void {
	vi.stubGlobal(
		'fetch',
		vi
			.fn()
			.mockImplementation((input: URL | string) =>
				Promise.resolve(
					String(input).includes('/auth/v1/user') ? new Response('{}', { status: 200 }) : exhibits
				)
			)
	);
}

async function result(response: Response): Promise<Record<string, unknown>> {
	const text = await response.text();
	const data = text.startsWith('{') ? text : (/^data: (.*)$/m.exec(text)?.[1] ?? '{}');
	return (JSON.parse(data) as { result: Record<string, unknown> }).result;
}

function callTool(): Request {
	return rpc(
		{
			jsonrpc: '2.0',
			id: 1,
			method: 'tools/call',
			params: { name: 'list_exhibits', arguments: {} }
		},
		{ authorization: `Bearer ${token}` }
	);
}

describe('serveMcp', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('asks for a sign-in and points at the protected resource metadata', async () => {
		vi.stubGlobal('fetch', vi.fn());

		const response = await serveMcp(rpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' }), config);

		expect(response.status).toBe(401);
		expect(response.headers.get('www-authenticate')).toContain(
			'resource_metadata="https://app.example.test/.well-known/oauth-protected-resource/mcp"'
		);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('lists the exhibits tool to a signed-in user', async () => {
		stubSupabase(new Response('[]'));

		const response = await serveMcp(
			rpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, { authorization: `Bearer ${token}` }),
			config
		);

		expect(response.status).toBe(200);
		expect(await result(response)).toMatchObject({
			tools: [{ name: 'list_exhibits', annotations: { readOnlyHint: true } }]
		});
	});

	it('returns the exhibits read with the token of the user', async () => {
		stubSupabase(
			new Response(
				JSON.stringify([{ code: 'eras', room_code: 'era_enfilade', position: 1, hidden: false }]),
				{
					headers: { 'content-type': 'application/json' }
				}
			)
		);

		const content = (await result(await serveMcp(callTool(), config))).content as {
			text: string;
		}[];

		expect(JSON.parse(content[0].text)).toEqual([
			{ code: 'eras', room: 'era_enfilade', position: 1, hidden: false }
		]);
	});

	it('reports a database error as a tool error', async () => {
		stubSupabase(
			new Response(JSON.stringify({ message: 'permission denied' }), {
				status: 403,
				headers: { 'content-type': 'application/json' }
			})
		);

		expect(await result(await serveMcp(callTool(), config))).toMatchObject({
			isError: true,
			content: [{ type: 'text', text: 'permission denied' }]
		});
	});
});
