import { collectionErrorMessage } from '#lib/catalogue/errors/errors.ts';
import { supabase } from '#lib/shared/data/supabase/supabase.ts';
import { loadExhibitTexts } from '#lib/career/exhibit-texts-data/exhibit-texts-data.ts';
import { withTiers } from '#lib/career/exhibits/exhibits.ts';
import type { Exhibit } from '#lib/career/types/exhibit.ts';
import type { ExhibitProgress } from '#lib/career/types/exhibit-progress.ts';
import type { UnlockedTier } from '#lib/career/types/unlocked-tier.ts';

type ExhibitsResult = { exhibits: ExhibitProgress[]; error?: string };
type TiersResult = { tiers: UnlockedTier[]; error?: string };
type DisplayCaseResult = { exhibits: Exhibit[]; error?: string };

export async function unlockExhibits(): Promise<ExhibitsResult> {
	const { data, error } = await supabase.rpc('unlock_exhibits', {
		time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone
	});
	if (error || !data) return { exhibits: [], error: collectionErrorMessage(error ?? {}) };
	return { exhibits: data };
}

export async function loadUnlockedTiers(): Promise<TiersResult> {
	const { data, error } = await supabase
		.from('exhibit_tiers')
		.select('exhibit, tier, unlocked_at, seen_at')
		.order('exhibit')
		.order('tier');
	if (error || !data) return { tiers: [], error: collectionErrorMessage(error ?? {}) };
	return {
		tiers: data.map((row) => ({
			exhibit: row.exhibit,
			tier: row.tier,
			unlockedAt: new Date(row.unlocked_at),
			seenAt: row.seen_at ? new Date(row.seen_at) : undefined
		}))
	};
}

export async function markTiersSeen(now: Date = new Date()): Promise<{ error?: string }> {
	const { error } = await supabase
		.from('exhibit_tiers')
		.update({ seen_at: now.toISOString() })
		.is('seen_at', null);
	return error ? { error: collectionErrorMessage(error) } : {};
}

export async function recordLongLook(): Promise<{ error?: string }> {
	const { error } = await supabase.rpc('record_long_look');
	return error ? { error: collectionErrorMessage(error) } : {};
}

export async function recordGiottoFly(): Promise<{ error?: string }> {
	const { error } = await supabase.rpc('record_giotto_fly');
	return error ? { error: collectionErrorMessage(error) } : {};
}

export async function recordLegalRead(): Promise<{ error?: string }> {
	const { error } = await supabase.rpc('record_legal_read');
	return error ? { error: collectionErrorMessage(error) } : {};
}

export async function recordNightLight(): Promise<{ recorded: boolean; error?: string }> {
	const { data, error } = await supabase.rpc('record_night_light', {
		time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone
	});
	if (error) return { recorded: false, error: collectionErrorMessage(error) };
	return { recorded: data === true };
}

export async function loadDisplayCase(): Promise<DisplayCaseResult> {
	const [counted, published] = await Promise.all([unlockExhibits(), loadExhibitTexts()]);
	if (counted.error) return { exhibits: [], error: counted.error };
	if (published.error) return { exhibits: [], error: published.error };
	const unlocked = await loadUnlockedTiers();
	if (unlocked.error) return { exhibits: [], error: unlocked.error };
	return { exhibits: withTiers(counted.exhibits, unlocked.tiers, published.texts) };
}
