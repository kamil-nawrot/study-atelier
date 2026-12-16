import { collectionErrorMessage } from '#lib/catalogue/errors/errors.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import type { ExhibitTexts } from '#lib/career/types/exhibit-texts.ts';

type TextsResult = { texts: Record<string, ExhibitTexts>; error?: string };
type NamesResult = { names: Record<string, string>; error?: string };

export async function loadExhibitTexts(): Promise<TextsResult> {
	const { data, error } = await supabase
		.from('exhibit_texts')
		.select('exhibit, name, about, exhibit_curiosities(tier, text, source)')
		.eq('version', 'published');
	if (error || !data) return { texts: {}, error: collectionErrorMessage(error ?? {}) };
	return {
		texts: Object.fromEntries(
			data.map((row) => [
				row.exhibit,
				{
					name: row.name,
					about: row.about,
					curiosities: [...row.exhibit_curiosities].sort((a, b) => a.tier - b.tier)
				}
			])
		)
	};
}

export async function loadExhibitNames(codes: string[]): Promise<NamesResult> {
	if (codes.length === 0) return { names: {} };
	const { data, error } = await supabase
		.from('exhibit_texts')
		.select('exhibit, name')
		.eq('version', 'published')
		.in('exhibit', codes);
	if (error || !data) return { names: {}, error: collectionErrorMessage(error ?? {}) };
	return { names: Object.fromEntries(data.map((row) => [row.exhibit, row.name])) };
}
