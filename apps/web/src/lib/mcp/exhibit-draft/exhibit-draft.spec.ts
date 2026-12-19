import { describe, expect, it } from 'vitest';
import { draftProblems } from './exhibit-draft.ts';

const draft = {
	code: 'eras',
	name: 'Świątynia della Tosse',
	about: 'Rycina Piranesiego.',
	curiosities: [
		{ tier: 1, text: 'Pierwsza.', source: 'https://example.org/one' },
		{ tier: 3, text: 'Trzecia.', source: 'http://example.org/three' }
	]
};

describe('draftProblems', () => {
	it('accepts a complete draft whose tiers leave gaps', () => {
		expect(draftProblems(draft)).toEqual([]);
	});

	it('accepts a draft without curiosities', () => {
		expect(draftProblems({ ...draft, curiosities: [] })).toEqual([]);
	});

	it('names an empty name and description', () => {
		expect(draftProblems({ ...draft, name: '  ', about: '' })).toEqual([
			'The name is empty.',
			'The description (about) is empty.'
		]);
	});

	it('names every broken curiosity by its place and tier', () => {
		expect(
			draftProblems({
				...draft,
				curiosities: [
					{ tier: 0, text: 'Zero.', source: 'https://example.org/zero' },
					{ tier: 2, text: ' ', source: 'example.org/two' },
					{ tier: 2, text: 'Druga.', source: 'https://example.org/two again' },
					{ tier: 1.5, text: 'Półtora.', source: 'ftp://example.org/half' }
				]
			})
		).toEqual([
			'Curiosity 1 (tier 0): the tier must be a whole number of at least 1.',
			'Curiosity 2 (tier 2): the text is empty.',
			'Curiosity 2 (tier 2): the source must be one http or https link without spaces.',
			'Curiosity 3 (tier 2): another curiosity already has this tier; each tier holds one.',
			'Curiosity 3 (tier 2): the source must be one http or https link without spaces.',
			'Curiosity 4 (tier 1.5): the tier must be a whole number of at least 1.',
			'Curiosity 4 (tier 1.5): the source must be one http or https link without spaces.'
		]);
	});
});
