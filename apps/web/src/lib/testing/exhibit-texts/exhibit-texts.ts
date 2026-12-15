import type { ExhibitTexts } from '#lib/career/types/exhibit-texts.ts';

export function sampleExhibitTexts(code: string, curiosities = 3): ExhibitTexts {
	return {
		name: `Exhibit ${code}`,
		about: `The engraving of the exhibit ${code}.`,
		curiosities: Array.from({ length: curiosities }, (_, index) => ({
			tier: index + 1,
			text: `Curiosity ${index + 1} of the exhibit ${code}.`,
			source: `https://example.org/${code}/${index + 1}`
		}))
	};
}
