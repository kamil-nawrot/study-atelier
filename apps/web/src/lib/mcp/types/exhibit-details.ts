import type { ExhibitVersion } from '#lib/mcp/types/exhibit-version.ts';

export type ExhibitDetails = {
	code: string;
	tiers: number;
	published: ExhibitVersion | null;
	draft: ExhibitVersion | null;
};
