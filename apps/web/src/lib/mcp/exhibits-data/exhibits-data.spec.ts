import { afterEach, describe, expect, it, vi } from 'vitest';
import { listExhibits } from './exhibits-data.ts';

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

describe('listExhibits', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('reads the exhibits as the signed-in user', async () => {
		const fetchSpy = stubRest([
			{ code: 'eras', room_code: 'era_enfilade', position: 1, hidden: false }
		]);

		const result = await listExhibits('user-token', config);

		expect(result).toEqual({
			exhibits: [{ code: 'eras', room: 'era_enfilade', position: 1, hidden: false }]
		});
		const [url, init] = fetchSpy.mock.calls[0] as [URL | string, RequestInit];
		expect(String(url)).toContain('/rest/v1/exhibits?select=code%2Croom_code%2Cposition%2Chidden');
		expect(new Headers(init.headers).get('authorization')).toBe('Bearer user-token');
	});

	it('returns the error of the database', async () => {
		stubRest({ code: '42501', message: 'permission denied for table exhibits' }, 403);

		expect(await listExhibits('user-token', config)).toEqual({
			error: 'permission denied for table exhibits'
		});
	});
});
