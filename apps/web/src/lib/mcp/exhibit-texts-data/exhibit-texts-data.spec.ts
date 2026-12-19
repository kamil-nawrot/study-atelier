import { afterEach, describe, expect, it, vi } from 'vitest';
import { readExhibit, saveExhibitDraft } from './exhibit-texts-data.ts';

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

function request(fetchSpy: ReturnType<typeof vi.fn>): { url: URL; init: RequestInit } {
	const [url, init] = fetchSpy.mock.calls[0] as [URL | string, RequestInit];
	return { url: new URL(String(url)), init };
}

const draft = {
	code: 'eras',
	name: 'Nowa nazwa',
	about: 'Nowy opis.',
	curiosities: [{ tier: 2, text: 'Ciekawostka.', source: 'https://example.org/two' }]
};

describe('readExhibit', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('reads both versions with their curiosities in tier order as the signed-in user', async () => {
		const fetchSpy = stubRest([
			{
				code: 'eras',
				thresholds: [1, 5, 10],
				exhibit_texts: [
					{
						version: 'draft',
						name: 'Szkic',
						about: 'Opis szkicu.',
						exhibit_curiosities: [{ tier: 1, text: 'Nowa.', source: 'https://example.org/new' }]
					},
					{
						version: 'published',
						name: 'Epoki',
						about: 'Opis.',
						exhibit_curiosities: [
							{ tier: 3, text: 'Trzecia.', source: 'https://example.org/three' },
							{ tier: 1, text: 'Pierwsza.', source: 'https://example.org/one' }
						]
					}
				]
			}
		]);

		expect(await readExhibit('user-token', config, 'eras')).toEqual({
			exhibit: {
				code: 'eras',
				tiers: 3,
				published: {
					name: 'Epoki',
					about: 'Opis.',
					curiosities: [
						{ tier: 1, text: 'Pierwsza.', source: 'https://example.org/one' },
						{ tier: 3, text: 'Trzecia.', source: 'https://example.org/three' }
					]
				},
				draft: {
					name: 'Szkic',
					about: 'Opis szkicu.',
					curiosities: [{ tier: 1, text: 'Nowa.', source: 'https://example.org/new' }]
				}
			}
		});
		const { url, init } = request(fetchSpy);
		expect(url.pathname).toBe('/rest/v1/exhibits');
		expect(url.searchParams.get('code')).toBe('eq.eras');
		expect(new Headers(init.headers).get('authorization')).toBe('Bearer user-token');
	});

	it('returns no draft when the exhibit has none', async () => {
		stubRest([
			{
				code: 'eras',
				thresholds: [1],
				exhibit_texts: [
					{ version: 'published', name: 'Epoki', about: 'Opis.', exhibit_curiosities: [] }
				]
			}
		]);

		expect(await readExhibit('user-token', config, 'eras')).toMatchObject({
			exhibit: { draft: null, published: { curiosities: [] } }
		});
	});

	it('tells an unknown code apart from an error', async () => {
		stubRest([]);
		expect(await readExhibit('user-token', config, 'nowhere')).toEqual({ missing: true });

		stubRest({ message: 'permission denied for table exhibits' }, 403);
		expect(await readExhibit('user-token', config, 'eras')).toEqual({
			error: 'permission denied for table exhibits'
		});
	});
});

describe('saveExhibitDraft', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('sends the whole draft to save_exhibit_draft as the signed-in user', async () => {
		const fetchSpy = stubRest(true);

		expect(await saveExhibitDraft('user-token', config, draft)).toEqual({ saved: true });
		const { url, init } = request(fetchSpy);
		expect(url.pathname).toBe('/rest/v1/rpc/save_exhibit_draft');
		expect(JSON.parse(String(init.body))).toEqual({
			exhibit_code: 'eras',
			draft_name: 'Nowa nazwa',
			draft_about: 'Nowy opis.',
			draft_curiosities: [{ tier: 2, text: 'Ciekawostka.', source: 'https://example.org/two' }]
		});
		expect(new Headers(init.headers).get('authorization')).toBe('Bearer user-token');
	});

	it('reports a draft equal to the published version as not saved', async () => {
		stubRest(false);
		expect(await saveExhibitDraft('user-token', config, draft)).toEqual({ saved: false });
	});

	it('tells an unknown code apart from an error', async () => {
		stubRest({ code: 'PT404', message: 'there is no exhibit with the code nowhere' }, 404);
		expect(await saveExhibitDraft('user-token', config, draft)).toEqual({ missing: true });

		stubRest({ code: '22023', message: 'the exhibit eras has 3 tiers' }, 400);
		expect(await saveExhibitDraft('user-token', config, draft)).toEqual({
			error: 'the exhibit eras has 3 tiers'
		});
	});
});
