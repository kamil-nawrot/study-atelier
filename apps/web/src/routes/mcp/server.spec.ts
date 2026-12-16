import { describe, expect, it, vi } from 'vitest';
import { DELETE, GET, POST } from './+server.ts';

function call(handler: typeof GET, method: string): Promise<Response> {
	const request = new Request('https://app.example.test/mcp', { method });
	return handler({ request } as never) as Promise<Response>;
}

describe('/mcp', () => {
	it('asks every method for a sign-in before it reaches the MCP server', async () => {
		vi.stubGlobal('fetch', vi.fn());

		for (const [handler, method] of [
			[GET, 'GET'],
			[POST, 'POST'],
			[DELETE, 'DELETE']
		] as const) {
			expect((await call(handler, method)).status).toBe(401);
		}
		expect(fetch).not.toHaveBeenCalled();
		vi.unstubAllGlobals();
	});
});
