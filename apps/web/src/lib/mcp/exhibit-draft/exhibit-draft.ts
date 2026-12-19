import type { ExhibitDraft } from '#lib/mcp/types/exhibit-draft.ts';

const SOURCE = /^https?:\/\/\S+$/;

function blank(text: string): boolean {
	return text.trim() === '';
}

function curiosityProblems(draft: ExhibitDraft): string[] {
	const problems: string[] = [];
	const seen = new Set<number>();
	for (const [index, curiosity] of draft.curiosities.entries()) {
		const label = `Curiosity ${index + 1} (tier ${curiosity.tier})`;
		if (!Number.isInteger(curiosity.tier) || curiosity.tier < 1)
			problems.push(`${label}: the tier must be a whole number of at least 1.`);
		else if (seen.has(curiosity.tier))
			problems.push(`${label}: another curiosity already has this tier; each tier holds one.`);
		seen.add(curiosity.tier);
		if (blank(curiosity.text)) problems.push(`${label}: the text is empty.`);
		if (!SOURCE.test(curiosity.source))
			problems.push(`${label}: the source must be one http or https link without spaces.`);
	}
	return problems;
}

export function draftProblems(draft: ExhibitDraft): string[] {
	const problems: string[] = [];
	if (blank(draft.name)) problems.push('The name is empty.');
	if (blank(draft.about)) problems.push('The description (about) is empty.');
	return [...problems, ...curiosityProblems(draft)];
}
