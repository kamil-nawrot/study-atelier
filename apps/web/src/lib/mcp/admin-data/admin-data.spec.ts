import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkAdmin } from './admin-data.ts';

const config = { supabaseUrl: 'https://project.example.test', publishableKey: 'publishable' };

function stubRest(body: unknown, status = 200): ReturnType<typeof vi.fn> {
	const fetchSpy = vi.fn().mockResolvedValue(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' }
		})
	);
	vi.stubGlobal('fetch', fetchSpy);
	return fetchSpy;
}

describe('checkAdmin', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('asks the database as the signed-in user whether they are an admin', async () => {
		const fetchSpy = stubRest(true);

		expect(await checkAdmin('user-token', config)).toEqual({ admin: true });
		const [url, init] = fetchSpy.mock.calls[0] as [URL | string, RequestInit];
		expect(String(url)).toContain('/rest/v1/rpc/is_admin');
		expect(new Headers(init.headers).get('authorization')).toBe('Bearer user-token');
	});

	it('reports a user who is not an admin', async () => {
		stubRest(false);

		expect(await checkAdmin('user-token', config)).toEqual({ admin: false });
	});

	it('returns the error of the database', async () => {
		stubRest({ code: '42501', message: 'permission denied for function is_admin' }, 403);

		expect(await checkAdmin('user-token', config)).toEqual({
			error: 'permission denied for function is_admin'
		});
	});
});
