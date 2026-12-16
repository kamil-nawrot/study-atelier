import { beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import { m } from '#lib/i18n/i18n.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import { loadExhibitNames, loadExhibitTexts } from './exhibit-texts-data.ts';

vi.mock('#lib/shared/data/supabase/supabase.ts', () => ({
	supabase: { from: vi.fn() }
}));

type QueryChain = {
	select: Mock;
	eq: Mock;
	in: Mock;
	then: (resolve: (value: unknown) => unknown) => Promise<unknown>;
};

function query(result: unknown): QueryChain {
	const chain: QueryChain = {
		select: vi.fn(() => chain),
		eq: vi.fn(() => chain),
		in: vi.fn(() => chain),
		then: (resolve) => Promise.resolve(result).then(resolve)
	};
	return chain;
}

const from = vi.mocked(supabase.from);

describe('exhibit texts data', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('reads the published texts of every exhibit with their curiosities in the order of the tiers', async () => {
		const chain = query({
			data: [
				{
					exhibit: 'collection',
					name: 'Cabinet',
					about: 'An engraving.',
					exhibit_curiosities: [
						{ tier: 2, text: 'Second', source: 'https://example.org/2' },
						{ tier: 1, text: 'First', source: 'https://example.org/1' }
					]
				}
			],
			error: null
		});
		from.mockReturnValue(chain as never);

		await expect(loadExhibitTexts()).resolves.toEqual({
			texts: {
				collection: {
					name: 'Cabinet',
					about: 'An engraving.',
					curiosities: [
						{ tier: 1, text: 'First', source: 'https://example.org/1' },
						{ tier: 2, text: 'Second', source: 'https://example.org/2' }
					]
				}
			}
		});
		expect(from).toHaveBeenCalledWith('exhibit_texts');
		expect(chain.eq).toHaveBeenCalledWith('version', 'published');
	});

	it('gives a message when the texts cannot be read', async () => {
		from.mockReturnValue(
			query({ data: null, error: { message: 'TypeError: Failed to fetch' } }) as never
		);

		await expect(loadExhibitTexts()).resolves.toEqual({
			texts: {},
			error: m.collectionErrors.network
		});
	});

	it('reads the published names of the given exhibits only', async () => {
		const chain = query({ data: [{ exhibit: 'eras', name: 'Temple' }], error: null });
		from.mockReturnValue(chain as never);

		await expect(loadExhibitNames(['eras'])).resolves.toEqual({ names: { eras: 'Temple' } });
		expect(chain.eq).toHaveBeenCalledWith('version', 'published');
		expect(chain.in).toHaveBeenCalledWith('exhibit', ['eras']);
	});

	it('asks for no names when no exhibit is given and gives a message when they cannot be read', async () => {
		await expect(loadExhibitNames([])).resolves.toEqual({ names: {} });
		expect(from).not.toHaveBeenCalled();

		from.mockReturnValue(query({ data: null, error: { message: 'boom' } }) as never);
		expect((await loadExhibitNames(['eras'])).error).toBeDefined();
	});
});
