import type { Exhibit } from '#lib/career/types/exhibit.ts';
import type { ExhibitTexts } from '#lib/career/types/exhibit-texts.ts';
import type { ExhibitProgress } from '#lib/career/types/exhibit-progress.ts';
import type { Metal } from '#lib/career/types/metal.ts';
import type { UnlockedTier } from '#lib/career/types/unlocked-tier.ts';

const METALS: readonly Metal[] = ['bronze', 'silver', 'gold'];

export function withTiers(
	progress: ExhibitProgress[],
	tiers: UnlockedTier[],
	texts: Record<string, ExhibitTexts>
): Exhibit[] {
	return progress.map(({ exhibit, room, hidden, value, thresholds }) => ({
		code: exhibit,
		room,
		hidden,
		value,
		thresholds,
		tiers: tiers.filter((tier) => tier.exhibit === exhibit),
		texts: texts[exhibit] ?? { name: exhibit, about: '', curiosities: [] }
	}));
}

export function reachedTier(exhibit: Exhibit): number {
	const stored = Math.max(0, ...exhibit.tiers.map((tier) => tier.tier));
	const counted = exhibit.thresholds.filter((threshold) => exhibit.value >= threshold).length;
	return Math.min(Math.max(stored, counted), exhibit.thresholds.length);
}

export function nextThreshold(exhibit: Exhibit): number | undefined {
	return exhibit.thresholds[reachedTier(exhibit)];
}

export function metalOf(tier: number, total: number): Metal {
	if (tier <= 0) return 'none';
	if (tier >= total) return 'platinum';
	return METALS[Math.floor(((tier - 1) * METALS.length) / (total - 1))];
}

export function isHidden(exhibit: Exhibit): boolean {
	return exhibit.hidden && reachedTier(exhibit) === 0;
}

export function hasNewTier(exhibit: Exhibit): boolean {
	return exhibit.tiers.some((tier) => tier.seenAt === undefined);
}
